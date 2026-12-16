
import { useState } from "react";
import { TextField, Button, MenuItem, Stack, Box } from "@mui/material";

// Starting form values. tag_ids is a list because a transaction can have several tags
const emptyForm = { date: "", description: "", category_id: "", account_id: "", amount: "", tag_ids: [] };

// Today's date as YYYY-MM-DD for the date input field. 'en-CA' locale gives the correct format for the date input.
// It formats the date correctly, while still using the device's local timezone.
const today = () => new Date().toLocaleDateString('en-CA');

// Checks the form and returns an object of error messages (empty if the form is valid)
const validate = (form) => {
    const errors = {};
    if (!form.description.trim()) errors.description = "Description is required"

    const amount = Number(form.amount);
    if (form.amount === '' || isNaN(amount) || amount <= 0) {
        errors.amount = "Amount must be greater than 0"
    }

    if (!form.account_id) errors.account_id = "Account is required"
    if (!form.category_id) errors.category_id = "Category is required"
    if (!form.date) errors.date = "Date is required"

    return errors
}


// Used for both adding and editing: editingTransaction is only set when editing
const TransactionForm = ({ accounts, categories, tags, selectedTagIds, onSubmit, editingTransaction, onCancel }) => {
    // When editing, start with the transaction's values (as strings, like the inputs hold). Otherwise start empty with today's date
    const [form, setForm] = useState(
        editingTransaction
            ? {
                date: editingTransaction.date,
                description: editingTransaction.description,
                amount: String(editingTransaction.amount),
                account_id: String(editingTransaction.account_id),
                category_id: String(editingTransaction.category_id),
                tag_ids: selectedTagIds,
            }

            : { ...emptyForm, date: today() }
    )
    const [errors, setErrors] = useState({})



    const handleChange = (event) => {
        const { name, value } = event.target;
        setForm({ ...form, [name]: value });
    }

    const handleSubmit = (event) => {
        event.preventDefault()
        // Stop here if there are any errors, so nothing is saved
        const newErrors = validate(form)
        setErrors(newErrors)
        if (Object.keys(newErrors).length > 0) return

        // The form holds strings, so convert the amount and ids to numbers for the API
        const newTransaction = {
            date: form.date,
            description: form.description.trim(),
            amount: Number(form.amount),
            account_id: Number(form.account_id),
            category_id: Number(form.category_id),
        }

        // The page saves the transaction and its tags, then the form is reset ready for the next one
        onSubmit(newTransaction, form.tag_ids)
            .then(() => {
                setForm({ ...emptyForm, date: today() })
                setErrors({})
            })
    }

    return (
        <Box component="form" onSubmit={handleSubmit} sx={{ pt: 1 }}>
            <Stack spacing={2.5}>
                <TextField
                    label="Date"
                    fullWidth
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    slotProps={{ inputLabel: { shrink: true } }}
                    error={Boolean(errors.date)}
                    helperText={errors.date}
                />
                <TextField
                    label="Description"
                    fullWidth
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    error={Boolean(errors.description)}
                    helperText={errors.description}
                />
                <TextField
                    select
                    label="Account"
                    name="account_id"
                    value={form.account_id}
                    onChange={handleChange}
                    fullWidth
                    error={Boolean(errors.account_id)}
                    helperText={errors.account_id}
                >
                    {accounts
                        // Archived accounts can't get new transactions, but keep the one already on an edited transaction
                        .filter(account => !account.is_archived || String(account.id) === form.account_id)
                        .map(account => (
                            <MenuItem key={account.id} value={String(account.id)}>
                                {account.name}
                            </MenuItem>
                        ))}
                </TextField>
                <TextField
                    select
                    label="Category"
                    name="category_id"
                    value={form.category_id}
                    onChange={handleChange}
                    fullWidth
                    error={Boolean(errors.category_id)}
                    helperText={errors.category_id}
                >
                    {categories
                        // Archived categories can't be used for new transactions, but keep the one already on an edited transaction
                        .filter(category => !category.is_archived || String(category.id) === form.category_id)
                        .map(category => (
                            <MenuItem key={category.id} value={String(category.id)}>
                                {category.name}
                            </MenuItem>
                        ))}
                </TextField>
                <TextField
                    label="Amount"
                    fullWidth
                    type="number"
                    name="amount"
                    value={form.amount}
                    onChange={handleChange}
                    error={Boolean(errors.amount)}
                    helperText={errors.amount}
                />
                {/* Tags are optional and several can be picked at once (multiple select) */}
                <TextField
                    select
                    label="Tags"
                    name="tag_ids"
                    value={form.tag_ids}
                    onChange={handleChange}
                    fullWidth
                    slotProps={{
                        select: {
                            multiple: true,
                            renderValue: (selected) =>
                                selected.map(id => tags.find(tag => tag.id === id)?.name).join(', ')
                        }
                    }}
                >
                    {tags.map(tag => (
                        <MenuItem key={tag.id} value={tag.id}>
                            {tag.name}
                        </MenuItem>
                    ))}
                </TextField>

                <Stack direction="row" spacing={1} sx={{ justifyContent: 'flex-end' }}>
                    <Button onClick={onCancel}>Cancel</Button>
                    <Button type="submit" variant="contained">
                        {editingTransaction ? 'Save changes' : 'Add transaction'}
                    </Button>
                </Stack>
            </Stack>
        </Box>
    )
}

export default TransactionForm