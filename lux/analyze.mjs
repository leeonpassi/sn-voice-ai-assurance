import { analyze, title } from "./domain.mjs";
export const maxBytes = 1048576;
export function evaluate(text) {
  if (new TextEncoder().encode(text).length > maxBytes)
    throw Error("File exceeds 1 MiB.");
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw Error("Enter valid JSON. Use the example to check the format.");
  }
  try {
    return { version: 1, application: title, ...analyze(data) };
  } catch (error) {
    if (error instanceof TypeError)
      throw Error("Check the required fields in each record.");
    throw error;
  }
}
