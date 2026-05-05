from flask import Flask, request, render_template_string

app = Flask(__name__)

@app.route('/', methods=['GET','POST'])
def home():
    bmi = ""
    if request.method=='POST':
        w = request.form.get('w')
        h = request.form.get('h')
        
        if w and h:           
            w=float(w)
            h=float(h)
            h = h / 100
            bmi = round(w / (h * h), 2)
    
    return render_template_string('''
        <form method="POST">
        <input name="w" placeholder="Enter Weight: ">
        <input name="h" placeholder="Enter Height: ">
        <button type="submit">Calc</button>
        </form>
        <p>BMI: {{ bmi }}</p>
        ''', bmi=bmi)


app.run("",8000)