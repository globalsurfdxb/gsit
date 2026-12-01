import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import FormSubmission from "@/app/models/FormSubmission";
import { FORM_KEY_CATEGORIES, type CreateFormSubmissionInput, type FormAnswer } from "@/app/types/formSubmission";
import { OPTIONAL_PHONE_FORM_KEYS, validateContact, validateNumericAnswers } from "@/app/lib/form-validation";

function cleanString(value: unknown, maxLength = 500) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function isAnswer(value: unknown): value is FormAnswer {
  if (!value || typeof value !== "object") return false;
  const answer = value as Partial<FormAnswer>;
  const answerValue = answer.value;
  const validValue =
    typeof answerValue === "string" ||
    typeof answerValue === "number" ||
    typeof answerValue === "boolean" ||
    answerValue === null ||
    (Array.isArray(answerValue) && answerValue.every((item) => typeof item === "string"));

  return (
    typeof answer.key === "string" && answer.key.length <= 100 &&
    typeof answer.label === "string" && answer.label.length <= 200 &&
    validValue
  );
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<CreateFormSubmissionInput>;
    const formKey = cleanString(body.formKey, 80) as keyof typeof FORM_KEY_CATEGORIES;
    const expectedCategory = FORM_KEY_CATEGORIES[formKey];
    const pageUrl = cleanString(body.pageUrl, 2048);

    if (!expectedCategory || body.category !== expectedCategory) {
      return NextResponse.json({ message: "Unknown form or category" }, { status: 400 });
    }

    try {
      const parsedUrl = new URL(pageUrl);
      if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") throw new Error();
    } catch {
      return NextResponse.json({ message: "A valid page URL is required" }, { status: 400 });
    }

    const contactInput = body.contact && typeof body.contact === "object" ? body.contact : {};
    const contact = {
      name: cleanString(contactInput.name, 160),
      email: cleanString(contactInput.email, 254).toLowerCase(),
      phone: cleanString(contactInput.phone, 80),
      company: cleanString(contactInput.company, 200),
    };

    const contactErrors = validateContact(contact, {
      phoneRequired: !OPTIONAL_PHONE_FORM_KEYS.has(formKey),
    });
    if (Object.keys(contactErrors).length > 0) {
      return NextResponse.json(
        {
          message: "Please correct your contact details.",
          errors: Object.entries(contactErrors).map(([field, message]) => ({ field, message })),
        },
        { status: 400 },
      );
    }

    const answers = Array.isArray(body.answers) ? body.answers : [];
    if (answers.length > 100 || !answers.every(isAnswer)) {
      return NextResponse.json({ message: "Invalid form answers" }, { status: 400 });
    }

    const answerErrors = validateNumericAnswers(formKey, answers);
    if (Object.keys(answerErrors).length > 0) {
      return NextResponse.json(
        {
          message: "Please correct the highlighted fields.",
          errors: Object.entries(answerErrors).map(([field, message]) => ({ field, message })),
        },
        { status: 400 },
      );
    }

    const payload = {
      category: expectedCategory,
      formKey,
      pageUrl,
      contact,
      answers: answers.map((answer) => ({
        key: cleanString(answer.key, 100),
        label: cleanString(answer.label, 200),
        value: Array.isArray(answer.value)
          ? answer.value.map((item) => cleanString(item, 5000))
          : typeof answer.value === "string"
            ? cleanString(answer.value, 5000)
            : answer.value,
      })),
    };

    await connectDB();
    const submission = await FormSubmission.create(payload);
    return NextResponse.json(
      { message: "Form submitted successfully", id: submission._id },
      { status: 201 },
    );
  } catch (error) {
    console.error("Form submission failed", error);
    return NextResponse.json({ message: "Unable to submit this form" }, { status: 500 });
  }
}
