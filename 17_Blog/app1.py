from flask import Flask,request,render_template_string
app=Flask(__name__)

posts=[]

@app.route('/',methods=['GET','POST'])
def home():
    if request.method=='POST':
        posts.append(request.form[{"title": title, "body": body}])
    return render_template_string('''
    <form method="post">
    <input name="title" placeholder="Enter Title">
    <input name="p" placeholder="Write Your Blog Here">
    <button>Add</button>
    </form>

    {% for i in posts %}
    <p>{{i}}</p>
    {% endfor %}
    ''',posts=posts, title=title, body=body)

app.run("",8000)