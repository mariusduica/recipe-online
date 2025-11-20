import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card, LoadingSpinner } from '../components/common';
import ShoppingListItem from '../components/shopping/ShoppingListItem';
import { useAuth } from '../context/AuthContext';
import type { ShoppingListItem as ShoppingListItemType } from '../services/shoppingListService';
import {
  getShoppingList,
  toggleItemChecked,
  deleteShoppingListItem,
  deleteCheckedItems,
  clearShoppingList,
} from '../services/shoppingListService';

const ShoppingList = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [items, setItems] = useState<ShoppingListItemType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    loadShoppingList();
  }, [user, navigate]);

  const loadShoppingList = async () => {
    if (!user) return;

    try {
      setLoading(true);
      const data = await getShoppingList(user.id);
      setItems(data);
      setError('');
    } catch (err: any) {
      setError(err.message || 'Failed to load shopping list');
      console.error('Error loading shopping list:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleChecked = async (itemId: string, checked: boolean) => {
    try {
      await toggleItemChecked(itemId, checked);
      setItems((prev) =>
        prev.map((item) =>
          item.id === itemId ? { ...item, checked } : item
        )
      );
    } catch (err: any) {
      console.error('Error toggling item:', err);
      alert(err.message || 'Failed to update item');
    }
  };

  const handleDeleteItem = async (itemId: string) => {
    try {
      await deleteShoppingListItem(itemId);
      setItems((prev) => prev.filter((item) => item.id !== itemId));
    } catch (err: any) {
      console.error('Error deleting item:', err);
      alert(err.message || 'Failed to delete item');
    }
  };

  const handleDeleteChecked = async () => {
    if (!user) return;

    const checkedCount = items.filter((item) => item.checked).length;
    if (checkedCount === 0) {
      alert('No checked items to delete');
      return;
    }

    if (!confirm(`Delete ${checkedCount} checked item${checkedCount > 1 ? 's' : ''}?`)) {
      return;
    }

    try {
      await deleteCheckedItems(user.id);
      setItems((prev) => prev.filter((item) => !item.checked));
    } catch (err: any) {
      console.error('Error deleting checked items:', err);
      alert(err.message || 'Failed to delete checked items');
    }
  };

  const handleClearAll = async () => {
    if (!user) return;

    if (items.length === 0) {
      return;
    }

    if (!confirm('Clear entire shopping list? This cannot be undone.')) {
      return;
    }

    try {
      await clearShoppingList(user.id);
      setItems([]);
    } catch (err: any) {
      console.error('Error clearing shopping list:', err);
      alert(err.message || 'Failed to clear shopping list');
    }
  };

  // Group items by recipe
  const groupedItems = items.reduce((acc, item) => {
    const key = item.recipe_id || 'manual';
    if (!acc[key]) {
      acc[key] = {
        recipeName: item.recipe_name || 'Manual Items',
        recipeId: item.recipe_id,
        items: [],
      };
    }
    acc[key].items.push(item);
    return acc;
  }, {} as Record<string, { recipeName: string; recipeId?: string; items: ShoppingListItemType[] }>);

  const checkedCount = items.filter((item) => item.checked).length;
  const totalCount = items.length;

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 rounded p-6 text-center">
          <p className="text-red-600 text-lg font-semibold mb-2">Error Loading Shopping List</p>
          <p className="text-red-500 mb-4">{error}</p>
          <button
            onClick={loadShoppingList}
            className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Shopping List</h1>
        <p className="text-gray-600">
          Keep track of ingredients you need for your recipes
        </p>
      </div>

      {/* Stats and Actions */}
      {items.length > 0 && (
        <Card className="mb-6">
          <Card.Content className="flex flex-col md:flex-row items-center justify-between gap-4 py-4">
            <div className="flex items-center gap-6">
              <div>
                <p className="text-sm text-gray-500">Total Items</p>
                <p className="text-2xl font-bold text-gray-800">{totalCount}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Checked</p>
                <p className="text-2xl font-bold text-green-600">{checkedCount}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Remaining</p>
                <p className="text-2xl font-bold text-orange-600">{totalCount - checkedCount}</p>
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={handleDeleteChecked}
                disabled={checkedCount === 0}
              >
                Delete Checked
              </Button>
              <Button
                variant="outline"
                onClick={handleClearAll}
                className="text-red-600 hover:text-red-700"
              >
                Clear All
              </Button>
            </div>
          </Card.Content>
        </Card>
      )}

      {/* Shopping List Items */}
      {items.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🛒</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Your Shopping List is Empty
          </h2>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            Browse recipes and click "Add to Shopping List" to start building your shopping list!
          </p>
          <Button onClick={() => navigate('/recipes')}>
            Browse Recipes
          </Button>
        </div>
      ) : (
        <div className="space-y-6">
          {Object.entries(groupedItems).map(([key, group]) => (
            <Card key={key}>
              <Card.Header>
                <div className="flex items-center justify-between">
                  <Card.Title>
                    {group.recipeName}
                    {group.items.length > 0 && (
                      <span className="ml-2 text-sm font-normal text-gray-500">
                        ({group.items.length} item{group.items.length > 1 ? 's' : ''})
                      </span>
                    )}
                  </Card.Title>
                  {group.recipeId && (
                    <Button
                      variant="outline"
                      size="small"
                      onClick={() => navigate(`/recipe/${group.recipeId}`)}
                    >
                      View Recipe
                    </Button>
                  )}
                </div>
              </Card.Header>
              <Card.Content>
                <div className="space-y-2">
                  {group.items.map((item) => (
                    <ShoppingListItem
                      key={item.id}
                      item={item}
                      onToggleChecked={handleToggleChecked}
                      onDelete={handleDeleteItem}
                    />
                  ))}
                </div>
              </Card.Content>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default ShoppingList;
