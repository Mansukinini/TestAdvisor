from flask import Flask, request, jsonify
from flask_cors import CORS
from azure_repository import AzureRepo
from azure_repository_inquiry import * 


app = Flask(__name__)
CORS(app)

def add_cors_headers(response):
    response.headers['Access-Control-Allow-Origin'] = '*'
    response.headers['Access-Control-Allow-Headers'] = 'Content-Type, Authorization'
    response.headers['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS'
    return response

@app.after_request
def after_request(response):
    return add_cors_headers(response)

@app.route("/azure_inquiry", methods=['OPTIONS', 'POST'])
def azure_inquiry():
    # Handle pre-flight request for CORS
    if request.method == 'OPTIONS':
        return '', 200

    # Ensure the incoming request is JSON
    if not request.is_json:
        return jsonify({"message": "Missing JSON in request"}), 400

    data = request.get_json()
    organization = data.get('organization')
    project = data.get('project')
    repository_id = data.get('repositoryId')
    commit_id = data.get('commitId')

    response = get_repository_data(organization, project, repository_id, commit_id)
    return jsonify({"response": response}), 200


if __name__ == "__main__":
    app.run(debug=True)