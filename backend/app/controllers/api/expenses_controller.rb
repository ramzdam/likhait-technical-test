class Api::ExpensesController < ApplicationController
  def index
    expenses = Expense.includes(:category).order(date: :desc)

    if params[:year].present? && params[:month].present?
      return render json: { error: "Invalid year or month" }, status: :bad_request unless
        params[:year] =~ /\A\d{4}\z/ && params[:month] =~ /\A(1[0-2]|[1-9])\z/

      year = params[:year].to_i
      month = params[:month].to_i

      start_date = Date.new(year, month, 1)
      end_date = start_date.end_of_month

      expenses = expenses.where(date: start_date..end_date)
    end

    render json: expenses.map { |expense| ExpenseSerializer.call(expense) }
  end

  def create
    expense = Expense.new(expense_params)

    if expense.save
      render json: ExpenseSerializer.call(expense), status: :created
    else
      render json: { errors: expense.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def update
    expense = Expense.find_by(id: params[:id])
    return render json: { error: "Expense not found" }, status: :not_found unless expense

    if expense.update(expense_params)
      render json: ExpenseSerializer.call(expense)
    else
      render json: { errors: expense.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def destroy
    expense = Expense.find_by(id: params[:id])
    return render json: { error: "Expense not found" }, status: :not_found unless expense

    if expense.destroy
      head :no_content
    else
      render json: { errors: expense.errors.full_messages }, status: :unprocessable_entity
    end
  end

  private

  def expense_params
    params.require(:expense).permit(:description, :amount, :category_id, :date)
  end
end