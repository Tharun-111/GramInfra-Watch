import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
from datetime import datetime, timedelta

CONDITION_ENC = {"Good": 0, "Moderate": 1, "Critical": 2}
TYPE_ENC = LabelEncoder().fit(["Village road", "Culvert / causeway", "Handpump / borewell", "Overhead water tank", "Irrigation canal", "Village streetlight", "Anganwadi / school", "Primary health centre", "Community toilet"])


class PredictiveModel:
    def __init__(self):
        self.model = RandomForestClassifier(n_estimators=100, random_state=42)
        self._train()

    def _train(self):
        """Train on synthetic data representative of infrastructure patterns."""
        np.random.seed(42)
        n = 1000
        conditions  = np.random.choice([0, 1, 2], n, p=[0.5, 0.3, 0.2])
        ages        = np.random.randint(0, 60, n)
        days_since  = np.random.randint(0, 730, n)
        issue_count = np.random.randint(0, 20, n)
        types       = np.random.randint(0, len(TYPE_ENC.classes_), n)

        X = np.column_stack([conditions, ages, days_since, issue_count, types])
        # Failure label: condition=Critical OR age>40 OR overdue maintenance OR many issues
        y = ((conditions == 2) | (ages > 40) | (days_since > 500) | (issue_count > 10)).astype(int)

        self.model.fit(X, y)
        print("RandomForest model trained")

    def predict(self, asset_data: dict) -> float:
        try:
            condition = CONDITION_ENC[asset_data.get("condition", "Good")]
            asset_type = TYPE_ENC.transform([asset_data.get("type", "Village road")])[0]
        except (ValueError, KeyError) as exc:
            raise ValueError("Unknown rural facility type or condition") from exc

        last_maint = asset_data.get("lastMaintenance", "2020-01-01")
        try:
            days_since = (datetime.now() - datetime.strptime(last_maint, "%Y-%m-%d")).days
        except ValueError:
            days_since = 365

        X = np.array([[
            condition,
            int(asset_data.get("age", 10)),
            days_since,
            int(asset_data.get("issueCount", 0)),
            asset_type,
        ]])
        prob = self.model.predict_proba(X)[0][1]
        return round(float(prob), 4)

    def suggest_date(self, asset_data: dict, probability: float) -> str:
        days = max(int((1 - probability) * 180), 7)
        return (datetime.now() + timedelta(days=days)).strftime("%Y-%m-%d")

    def get_feature_importance(self) -> dict:
        features = ["Condition", "Age", "Days Since Maintenance", "Issue Count", "Asset Type"]
        return {f: round(float(v), 4) for f, v in zip(features, self.model.feature_importances_)}
