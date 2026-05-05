from flask import Flask, redirect, request, render_template

app = Flask(__name__)
posts = []

@app.route('/', methods=['GET', 'POST'])
def index():
    return render_template("blog.html", posts=posts)

@app.route('/add', methods=['GET','POST'])
def add():
    title = request.form.get("title")
    body = request.form.get("body")
    if title and body:
        posts.append({"title": title, "body": body})
        return redirect("/")

if __name__ == '__main__':
    app.run("",8000, debug=True)




