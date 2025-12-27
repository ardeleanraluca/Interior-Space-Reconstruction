import openai
import time

openai.api_key = 'open-ai-key-here'
assistant_id = 'asst_5S66shdcIXJokl763jgDYwCv'
my_assistant = openai.beta.assistants.retrieve(assistant_id)
assistant_thread = openai.beta.threads.create()


def wait_on_run(run, thread):
    while run.status == "queued" or run.status == "in_progress":
        run = openai.beta.threads.runs.retrieve(
            thread_id=thread.id,
            run_id=run.id
        )
        time.sleep(0.5)

    return run


class GPTService:
    @staticmethod
    def generate_gpt4_chat_response(user_message):
        message = openai.beta.threads.messages.create(
            thread_id=assistant_thread.id,
            role="user",
            content=user_message
        )

        run = openai.beta.threads.runs.create(
            thread_id=assistant_thread.id,
            assistant_id=assistant_id
        )

        run = wait_on_run(run, assistant_thread)

        messages = openai.beta.threads.messages.list(
            thread_id=assistant_thread.id,
            order="asc",
            after=message.id
        )

        return messages.data[0].content[0].text.value

    @staticmethod
    def new_conversation():
        global assistant_thread
        assistant_thread = openai.beta.threads.create()
