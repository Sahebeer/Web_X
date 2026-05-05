from flask import Flask, request

app = Flask(__name__)

users = {"admin": "123"}  # fake DB

@app.route('/login')
def login():
    u = request.args.get('u')
    p = request.args.get('p')

    if users.get(u) == p:
        return "Login Success"
    else:
        return "Login Failed"

app.run(debug=True)