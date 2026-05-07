from flask import Flask, request, render_template, jsonify

app = Flask(__name__)
app.json.compact = False
app.json.sort_keys = False

# 1. Simple GET route
@app.route('/waddayaknow')
def waddayaknow():
    # The requirement is asking for a newline at the end (via demo-file.txt)
    return "Not much, you?\n"

# 2. POST Demo route
@app.route('/post-demo', methods=['GET', 'POST'])
def post_demo():
    if request.method == 'POST':
        # request.form behaves like a dictionary of the submitted data
        return jsonify(dict(request.form))
    
    # Returning this string if visiting via GET (like in the browser)
    return "That wasn't a POST request\n"

# 3. Form Template route
@app.route('/form-demo', methods=['GET', 'POST'])
def form_demo():
    if request.method == 'POST':
        # When clicking 'Save' on the form, it will send a POST request here
        return jsonify(dict(request.form))
    
    # Renders the HTML file from the /templates folder
    return render_template('form.html')
