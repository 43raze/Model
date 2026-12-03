import {
  getAllCategories,
  getCategoryById,
  addCategory,
  openEditingCategoryTitleById,
  saveEditingCategoryTitleById,
  cancelEditingCategoryTitleById,
  deleteCategoryById,
  getItemByIdFromCategoryId,
  addItemToCategory,
  openEditingItemTitleByIdFromCategoryId,
  saveEditingItemTitleByIdFromCategoryId,
  cancelEditingItemTitleByIdFromCategoryId,
  deleteItemByIdFromCategoryId,
} from './model.js'
import {
  renderCategories,
  resetFormAddCategory,
  renderFormAddCategoryError,
  renderFormAddItemError,
  renderFormEditCategory,
  renderFormEditCategoryError,
  renderFormEditItem,
  renderFormEditItemError,
} from './view/renders.js'
import { onDOMContentLoaded, addFormAddCategoryListener } from './view/listeners.js'

function handleContentLoaded() {
  addFormAddCategoryListener()
  renderCategories(getAllCategories())
}

function handleAddCategory(title) {
  const error = addCategory(title)
  if (error) return renderFormAddCategoryError(error)

  resetFormAddCategory()
  renderCategories(getAllCategories())
}

function handleAddItem(categoryId, title) {
  const error = addItemToCategory(categoryId, title)
  if (error) return renderFormAddItemError(categoryId, error)

  renderCategories(getAllCategories())
}

function handleOpenCategoryForEditing(categoryId) {
  openEditingCategoryTitleById(categoryId)
  renderFormEditCategory(getCategoryById(categoryId))
}

function handleSaveCategory(categoryId, title) {
  const error = saveEditingCategoryTitleById(categoryId, title)
  if (error) return renderFormEditCategoryError(categoryId, error)

  renderCategories(getAllCategories())
}

function handleCancelEditCategory(categoryId) {
  cancelEditingCategoryTitleById(categoryId)
  renderCategories(getAllCategories())
}

function handleDeleteCategory(categoryId) {
  deleteCategoryById(categoryId)
  renderCategories(getAllCategories())
}

function handleOpenItemForEditing(categoryId, itemId) {
  openEditingItemTitleByIdFromCategoryId(categoryId, itemId)
  renderFormEditItem(categoryId, getItemByIdFromCategoryId(categoryId, itemId))
}

function handleSaveItem(categoryId, itemId, title) {
  const error = saveEditingItemTitleByIdFromCategoryId(categoryId, itemId, title)
  if (error) return renderFormEditItemError(categoryId, itemId, error)

  renderCategories(getAllCategories())
}

function handleCancelEditItem(categoryId, itemId) {
  cancelEditingItemTitleByIdFromCategoryId(categoryId, itemId)
  renderCategories(getAllCategories())
}

function handleDeleteItem(categoryId, itemId) {
  deleteItemByIdFromCategoryId(categoryId, itemId)
  renderCategories(getAllCategories())
}

export {
  handleContentLoaded,
  handleAddCategory,
  handleAddItem,
  handleOpenCategoryForEditing,
  handleSaveCategory,
  handleCancelEditCategory,
  handleDeleteCategory,
  handleOpenItemForEditing,
  handleSaveItem,
  handleCancelEditItem,
  handleDeleteItem,
}

document.addEventListener('DOMContentLoaded', onDOMContentLoaded)
