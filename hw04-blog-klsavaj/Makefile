# Default to python3, but allow override
PYTHON ?= python3

# Run the app in debug mode on port 8000
run:
	cd tutorial; $(PYTHON) -m flask --app flaskr init-db  # initializes the database
	cd tutorial; $(PYTHON) -m flask --app flaskr run --debug --port 5500

# Register several users with the app
users:
	curl -d "username=krunal&password=123" http://127.0.0.1:5500/auth/register
	curl -d "username=axay&password=123" http://127.0.0.1:5500/auth/register
	curl -d "username=prince&password=123" http://127.0.0.1:5500/auth/register

# Get a copy of the tutorial from the flask repo on github.com using SSH
setup:
	git clone git@github.com:pallets/flask.git
	cp -r flask/examples/tutorial .
	rm -rf flask  # delete the flask repo that we just cloned
