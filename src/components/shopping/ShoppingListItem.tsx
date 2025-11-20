import type { ShoppingListItem as ShoppingListItemType } from '../../services/shoppingListService';

interface ShoppingListItemProps {
  item: ShoppingListItemType;
  onToggleChecked: (itemId: string, checked: boolean) => void;
  onDelete: (itemId: string) => void;
}

const ShoppingListItem = ({
  item,
  onToggleChecked,
  onDelete,
}: ShoppingListItemProps) => {
  return (
    <div
      className={`
        flex items-center justify-between p-3 rounded-lg border
        transition-all
        ${
          item.checked
            ? 'bg-gray-50 border-gray-200'
            : 'bg-white border-gray-300 hover:border-orange-300'
        }
      `}
    >
      <div className="flex items-center space-x-3 flex-1">
        {/* Checkbox */}
        <button
          onClick={() => onToggleChecked(item.id, !item.checked)}
          className={`
            flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center
            transition-all
            ${
              item.checked
                ? 'bg-green-500 border-green-500'
                : 'border-gray-300 hover:border-orange-500'
            }
          `}
          aria-label={item.checked ? 'Uncheck item' : 'Check item'}
        >
          {item.checked && (
            <svg
              className="w-3 h-3 text-white"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="3"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M5 13l4 4L19 7"></path>
            </svg>
          )}
        </button>

        {/* Item Text */}
        <div className="flex-1">
          <p
            className={`
              ${
                item.checked
                  ? 'line-through text-gray-500'
                  : 'text-gray-800'
              }
            `}
          >
            {item.ingredient}
          </p>
          {item.quantity && (
            <p className="text-sm text-gray-500">{item.quantity}</p>
          )}
        </div>
      </div>

      {/* Delete Button */}
      <button
        onClick={() => onDelete(item.id)}
        className="flex-shrink-0 ml-3 p-2 text-gray-400 hover:text-red-600 transition-colors"
        aria-label="Delete item"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
        </svg>
      </button>
    </div>
  );
};

export default ShoppingListItem;
