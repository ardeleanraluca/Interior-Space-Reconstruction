export interface GeneratorMessage {
  id?: string,
  dateTime?: Date,
  client_id?: string,
  isGenerator: boolean,
  images?: string[],
  prompt?: string,
  number_of_images?: number,
  negative_prompt?: string,
  strength?: number,
  steps?: number,
  seed?: string
}
