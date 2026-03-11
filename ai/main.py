from flask import Flask, jsonify, request
from Class import Analysis, SavingsPlan, PotentialSavings, BudgetWarning, SpendingCategory
from Advisor import get_savings_advice, get_top_investments
from StockData import get_top_stocks, get_all_stocks
from investing import downloader

import threading
import time
from datetime import datetime, timezone, timedelta

app = Flask(__name__)

import math
from flask.json.provider import DefaultJSONProvider

class SafeJSONProvider(DefaultJSONProvider):
    def dumps(self, obj, **kwargs):
        return super().dumps(self._sanitize(obj), **kwargs)
    def _sanitize(self, o):
        if isinstance(o, float) and (math.isinf(o) or math.isnan(o)):
            return None
        if isinstance(o, dict):
            return {k: self._sanitize(v) for k, v in o.items()}
        if isinstance(o, list):
            return [self._sanitize(v) for v in o]
        return o

app.json_provider_class = SafeJSONProvider
app.json = SafeJSONProvider(app)

# GMT+3 timezone
Autorunned = timezone(timedelta(hours=3))


## load predictions from the saved files if they exist
exist = get_top_stocks()
TOP_STOCKS = exist if exist else []
loadedstock = exist is None
RunLast = None

<<<<<<< Updated upstream

defpipeline():
    """Run full pipeline then load predicted stocks into memory"""
    global TOP_STOCKS, loadedstock, RunLast
    loadedstock = True
=======
def pipeline():
    """Run the stock pipeline and refresh in-memory predictions"""
>>>>>>> Stashed changes

    global TOP_STOCKS
    global loadedstock
    global RunLast

    loadedstock = True
    print("Starting stock pipeline...")

    try:
        result = downloader()

        if result:
            print("Pipeline finished. Stocks processed:", len(result))
        else:
            print("Pipeline finished but returned no data")

    except Exception as err:
        print("Pipeline error:", err)

    # Reload predictions
    stocks = get_top_stocks()

    if stocks:
        TOP_STOCKS = stocks
        RunLast = datetime.now(Autorunned).strftime("%Y-%m-%d %H:%M:%S GMT+3")
        print("Loaded", len(stocks), "predicted stocks")
        print("Last run:", RunLast)
    else:
        print("No new predictions. Keeping previous data.")

    loadedstock = False


def nightly_scheduler():
    """Runs the pipeline every day at 22:00 GMT+3"""

    while True:
        now = datetime.now(Autorunned)

        run_time = now.replace(hour=22, minute=0, second=0, microsecond=0)

        # if already past 22:00 today, schedule tomorrow
        if now >= run_time:
            run_time = run_time + timedelta(days=1)

        wait_seconds = (run_time - now).total_seconds()

        print("Next pipeline run:", run_time.strftime("%Y-%m-%d %H:%M:%S GMT+3"))
        print("Waiting", round(wait_seconds / 3600, 2), "hours")

        time.sleep(wait_seconds)

<<<<<<< Updated upstream
        print(f"\nNightly pipeline triggered at {datetime.now(Autorunned).strftime('%H:%M:%S GMT+3')}")
       pipeline()


# Start initial pipeline in background thread
loader_thread = threading.Thread(target=run_pipeline_and_load, daemon=True)
=======
        print("\nNightly pipeline starting...",
              datetime.now(Autorunned).strftime("%H:%M:%S GMT+3"))

        pipeline()


# Start first pipeline in background
loader_thread = threading.Thread(target=pipeline)
loader_thread.daemon = True
>>>>>>> Stashed changes
loader_thread.start()


def get_stocks():
    """Return currently loaded stocks"""

    if TOP_STOCKS:
        return TOP_STOCKS

    return []



@app.route("/api/stocks", methods=["GET"])
def stocks_top():
    """Return top predicted stocks"""

    stocks = get_top_stocks()

    return jsonify({
        "status": "success",
        "count": len(stocks),
        "RunLast": RunLast,
        "stocks": stocks
    })


@app.route("/api/stocks/all", methods=["GET"])
def stocks_all():
    """Return all stocks from last pipeline"""

    stocks = get_all_stocks()

    if not stocks:
        return jsonify({
            "status": "error",
            "message": "No pipeline data available yet"
        }), 503

    return jsonify({
        "status": "success",
        "count": len(stocks),
        "RunLast": RunLast,
        "stocks": stocks
    })



@app.route("/api/analyze", methods=["POST"])
def analyze_finances():

    try:
        data = request.get_json()

        if not data:
            return jsonify({
                "status": "error",
                "message": "No data received"
            }), 400

        required = [
            "monthly_income",
            "fixed_expenses",
            "variable_expenses",
            "monthly_savings_goal"
        ]

        for field in required:
            if field not in data:
                return jsonify({
                    "status": "error",
                    "message": f"Missing field: {field}"
                }), 400

        monthly_income = float(data["monthly_income"])
        fixed_expenses = float(data["fixed_expenses"])
        variable_expenses = float(data["variable_expenses"])
        savings_goal = float(data["monthly_savings_goal"])

        total_expenses = fixed_expenses + variable_expenses
        disposable_income = monthly_income - total_expenses

        user_id = data.get("user_id",)
        analysis = Analysis(user_id)

        plan = SavingsPlan(monthly_income, fixed_expenses, savings_goal)
        analysis.savings_plans.append(plan)

        if disposable_income > 0:
            saving_rate = (disposable_income / monthly_income) * 100

            analysis.potential_savings = PotentialSavings(
                0,
                savings_goal,
                saving_rate
            )
        else:
            warning = BudgetWarning(
                "Budget",
                disposable_income,
                "Immediate",
                abs(disposable_income)
            )

            analysis.budget_warnings.append(warning)

        habits = data.get("spending_habits", {})

        for category in habits:
            amount = habits[category]
            analysis.spending_categories[category] = SpendingCategory(category, amount)

        savings_advice = get_savings_advice(monthly_income, disposable_income)
        investments = get_top_investments(disposable_income, get_stocks())

        warnings = []
        for w in analysis.budget_warnings:
            warnings.append({
                "category": w.category,
                "amount": w.shortfall_amount
            })

        savings_rate = 0
        if monthly_income > 0:
            savings_rate = (disposable_income / monthly_income) * 100

        return jsonify({
            "status": "success",
            "analysis": {
                "monthly_income": monthly_income,
                "total_expenses": total_expenses,
                "disposable_income": round(disposable_income, 2),
                "savings_rate": round(savings_rate, 2),
                "budget_warnings": warnings
            },
            "savings_advice": savings_advice,
            "investment_recommendations": investments
        })

    except ValueError:
        return jsonify({
            "status": "error",
            "message": "Invalid numeric values"
        }), 400

    except Exception as err:
        return jsonify({
            "status": "error",
            "message": str(err)
        }), 500
    

@app.route("/api/invest", methods=["POST"])
def invest():
    """Return investment allocation based on disposable income"""

    try:
        data = request.get_json()

        if not data or "disposable_income" not in data:
            return jsonify({
                "status": "error",
                "message": "Missing field: disposable_income"
            }), 400

        disposable_income = float(data["disposable_income"])

        investments = get_top_investments(
            disposable_income,
            get_stocks()
        )

        return jsonify({
            "status": "success",
            "investments": investments
        })

    except ValueError:
        return jsonify({
            "status": "error",
            "message": "Invalid disposable_income value"
        }), 400

    except Exception as err:
        return jsonify({
            "status": "error",
            "message": str(err)
        }), 500


if __name__ == "__main__":

    print("Starting Flask API...")
    print("Server running at http://localhost:5000")

    app.run(
        debug=True, host="localhost", port=5000 )