import pytest
from app import app


@pytest.fixture
def client():
    """Create a test client for the Flask app."""
    app.config['TESTING'] = True
    with app.test_client() as client:
        yield client


def test_index_route(client):
    """Test that the index route returns the game.html template."""
    response = client.get('/')
    assert response.status_code == 200
    assert b'<!DOCTYPE html>' in response.data or b'<html' in response.data


def test_game_state_route(client):
    """Test the /game_state endpoint returns JSON with status ok."""
    response = client.get('/game_state')
    assert response.status_code == 200
    json_data = response.get_json()
    assert json_data is not None
    assert json_data['status'] == 'ok'


def test_update_player_route(client):
    """Test the /update_player endpoint accepts POST requests."""
    response = client.post('/update_player', 
                          json={'x': 100, 'y': 200},
                          content_type='application/json')
    assert response.status_code == 200
    json_data = response.get_json()
    assert json_data is not None
    assert json_data['status'] == 'ok'


def test_update_player_requires_post(client):
    """Test that /update_player only accepts POST requests."""
    response = client.get('/update_player')
    assert response.status_code == 405
