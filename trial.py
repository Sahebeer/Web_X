from flask import Flask, request, render_template_string
app = Flask(__name__)

@app.route('/', methods=['GET', 'POST'])
def home():
    msg = ""
    if request.method == 'POST':
        msg = "Thanks " + request.form.get('fb', '')
    return render_template_string('''
    <form method="post">
        <input name="fb">
        <button>Send</button>
    </form>
    <p>{{msg}}</p>
    ''', msg=msg)

app.run(debug=True)