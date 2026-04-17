import pandas as pd
from sklearn.linear_model import LinearRegression
import pickle

# Load dataset
data = pd.read_csv("../../data/raw/trends.csv")

# Basic cleaning
data = data.dropna()

# Create index column for training
data['index'] = range(len(data))

# Assume column name is 'value' (CHANGE if needed)
X = data[['index']]
y = data.iloc[:, 1]   # second column as target

model = LinearRegression()
model.fit(X, y)

# Save model
with open("model.pkl", "wb") as f:
    pickle.dump(model, f)

print("Model trained and saved ✅")