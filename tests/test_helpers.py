import numpy as np
from helpers import compute_product_of_world


def test_compute_product_of_world_basic():
    """Test basic product calculation."""
    result = compute_product_of_world(2000, 10, 100)
    expected = 2000 * 10 * 100
    assert result == expected


def test_compute_product_of_world_zeros():
    """Test product with zero values."""
    result = compute_product_of_world(0, 10, 100)
    assert result == 0
    
    result = compute_product_of_world(2000, 0, 100)
    assert result == 0


def test_compute_product_of_world_ones():
    """Test product with all ones."""
    result = compute_product_of_world(1, 1, 1)
    assert result == 1


def test_compute_product_of_world_large_numbers():
    """Test with large numbers to verify numpy handles them correctly."""
    result = compute_product_of_world(5000, 50, 500)
    expected = 5000 * 50 * 500
    assert result == expected
