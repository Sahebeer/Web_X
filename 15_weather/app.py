from flask import Flask, render_template, request

app = Flask(__name__)

@app.route('/', methods=['GET', 'POST'])
def weather():
    city = None
    temp = None
    desc = None

    if request.method == 'POST':
        city = request.form["city"]
        temp = 30
        desc = "Sunny"  

    return render_template("weather.html", city=city, temp=temp,desc=desc)

if __name__ == '__main__':
    app.run(debug=True)