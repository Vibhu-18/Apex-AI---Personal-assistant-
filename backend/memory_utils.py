import json
import os


FILE = "memory.json"


def load_memory():

    if not os.path.exists(FILE):
        return {}

    with open(FILE, "r") as f:
        return json.load(f)



def save_memory(user_id, text):

    memory = load_memory()

    if user_id not in memory:
        memory[user_id] = []


    memory[user_id].append(text)


    with open(FILE, "w") as f:
        json.dump(memory, f, indent=4)



def get_memory(user_id):

    memory = load_memory()

    return memory.get(user_id, [])