from flask import Flask, request, render_template_string

app = Flask(__name__)
posts = []

@app.route('/', methods=['GET', 'POST'])
def home():
    if request.method == 'POST':
        p = request.form.get('p')
        if p:
            posts.append(p)

    return render_template_string('''
    <form method="post">
        <input name="p">
        <button type="submit">Add</button>
    </form>

    {% for i in posts %}
        <p>{{ i }}</p>
    {% endfor %}
    ''', posts=posts)

app.run(debug=True)