class ExpenseSerializer
    def self.call(expense)
      {
        id: expense.id,
        description: expense.description,
        amount: expense.amount.to_f,
        category: expense.category.name,
        date: expense.date.to_s,
        created_at: expense.created_at,
        updated_at: expense.updated_at
      }
    end
  end