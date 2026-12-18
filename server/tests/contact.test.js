import test from "node:test";
import assert from "node:assert/strict";

import {
  contactLimits,
  contactValidationMessages,
  hasContactErrors,
  firstInvalidField,
  parseContactSubmission,
  sanitizeContactText,
  validateContactField,
} from "../contact.js";

const valid = {
  name: "Abebe Kebede",
  email: "abebe@example.com",
  subject: "Freelance backend work",
  message: "Hello Yemisrach, I would like to discuss a backend project with you.",
};

test("sanitizeContactText normalises line endings and drops control characters", () => {
  assert.equal(sanitizeContactText("  a\r\nb\u0007c  "), "a\nbc");
  assert.equal(sanitizeContactText("a\n\n\n\n\nb"), "a\n\nb");
  assert.equal(sanitizeContactText(null), "");
});

test("a complete submission passes with no errors", () => {
  const { value, errors } = parseContactSubmission(valid);
  assert.equal(hasContactErrors(errors), false);
  assert.deepEqual(value, valid);
  assert.equal(firstInvalidField(errors), undefined);
});

test("missing fields report the reader-facing message for each field", () => {
  const { errors } = parseContactSubmission({});
  assert.equal(errors.name, contactValidationMessages.name.required);
  assert.equal(errors.email, contactValidationMessages.email.required);
  assert.equal(errors.subject, contactValidationMessages.subject.required);
  assert.equal(errors.message, contactValidationMessages.message.required);
  assert.equal(firstInvalidField(errors), "name");
});

test("an invalid email address is rejected", () => {
  assert.equal(
    validateContactField("email", "not-an-email"),
    contactValidationMessages.email.invalid,
  );
  assert.equal(validateContactField("email", "a@b.co"), undefined);
});

test("length limits are enforced on both ends", () => {
  assert.equal(
    validateContactField("name", "A"),
    contactValidationMessages.name.tooShort,
  );
  assert.equal(
    validateContactField("name", "x".repeat(contactLimits.name.max + 1)),
    contactValidationMessages.name.tooLong,
  );
  assert.equal(
    validateContactField("message", "too short"),
    contactValidationMessages.message.tooShort,
  );
  assert.equal(
    validateContactField("subject", "x".repeat(contactLimits.subject.max + 1)),
    contactValidationMessages.subject.tooLong,
  );
});

test("non-string input is treated as empty instead of throwing", () => {
  const { errors } = parseContactSubmission({ name: 42, email: null, subject: [], message: {} });
  assert.equal(errors.name, contactValidationMessages.name.required);
  assert.equal(errors.email, contactValidationMessages.email.required);
});
