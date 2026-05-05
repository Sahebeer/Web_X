from flask import Flask, request, render_template

app = Flask(__name__)

@app.route('/', methods=['GET', 'POST'])
def login()
    if request,mehtod=="POST":
        name = request.form.get("name")
        return render_template("welcome.html", name=name)
    return render_template("login.html")

if __name__ == '__main__':
    app.run("",8000,debug=True)   