from flask import Flask, request, render_template

app = Flask(__name__)

@app.route('/', methods=['GET', 'POST'])
def home():
    projects = ["Ecosnap", "Weather App", "Expense Tracker"]
    name = "Sahebjot Singh Bandeshah"
    college = "KJSIT"
    skils = "html, css, js, python, flask"  

    return render_template('portfolio.html', projects=projects, name=name, college=college, skills=skils)

if __name__ == '__main__':
    app.run("",8000,debug=True)