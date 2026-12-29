
export class ValidationError extends Error { 
  constructor(field, message) {
    super(message);
    this.name = "ValidationError";
    this.field = field;
  }
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;


export const validateMember = (member) => {

  if (typeof member.firstName !== "string"
      || member.firstName.trim().length < 2
      || member.firstName.trim().length > 40) {
    throw new ValidationError("firstName", "Etunimen pitää olla 2–40 merkkiä");
  }


  if (typeof member.lastName !== "string"
      || member.lastName.trim().length < 2
      || member.lastName.trim().length > 40) {
    throw new ValidationError("lastName", "Sukunimen pitää olla 2–40 merkkiä");
  }


  if (typeof member.email !== "string"
      || !EMAIL.test(member.email)) {

    throw new ValidationError("email", "Sähköpostiosoite ei kelpaa");
  }


  if (!Number.isInteger(member.birthYear)
      || member.birthYear < 1900
      || member.birthYear > new Date().getFullYear()) {
    throw new ValidationError("birthYear", "Syntymävuosi pitää olla välillä 1900–" + new Date().getFullYear());
  }

  return true;
};