from flask import Flask, render_template, request

app = Flask(__name__)
feedback_list = []

@app.route('/', methods=['GET', 'POST'])

def feedback():
    if request.method == 'POST':
        name = request.form.get("name")
        comment = request.form.get("comment")

        if name and comment:
            feedback_list.append({"name": name, "comment": comment})
    return render_template('feedback.html', feedback_list=feedback_list)

if __name__ == '__main__':
    app.run(debug=True)
