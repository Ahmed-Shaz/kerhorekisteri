// validation.js
export class ValidationError extends Error {
  constructor(field, message) {
    super(message);
    this.name = "ValidationError";
    this.field = field;
  }
}
// sähköpostin kuvio: merkkejä ilman @:a ja välilyöntiä, @, merkkejä,
// piste ja vähintään 2 kirjainta. EMAIL.test("aino@example.com") → true
const EMAIL = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

// returns true, or throws a ValidationError for the first error found
export const validateMember = (member) => {
  // firstName: a string with 2-40 characters (spaces at the edges don't count)
  if (typeof member.firstName !== "string"
      || member.firstName.trim().length < 2
      || member.firstName.trim().length > 40) {
    throw new ValidationError("firstName", "Etunimen pitää olla 2–40 merkkiä");
  }

  // lastName: same rule
  if (typeof member.lastName !== "string"
      || member.lastName.trim().length < 2
      || member.lastName.trim().length > 40) {
    throw new ValidationError("lastName", "Sukunimen pitää olla 2–40 merkkiä");
  }

  // email: must be a string and match the EMAIL pattern
  if (typeof member.email !== "string"
      || !EMAIL.test(member.email)) {

    throw new ValidationError("email", "Sähköpostiosoite ei kelpaa");
  }

  // birthYear: an integer from 1900 to the current year
  if (!Number.isInteger(member.birthYear)
      || member.birthYear < 1900
      || member.birthYear > new Date().getFullYear()) {
    throw new ValidationError("birthYear", "Syntymävuosi pitää olla välillä 1900–" + new Date().getFullYear());
  }

  return true;
};