from pytrends.request import TrendReq
import pandas as pd

pytrends = TrendReq(hl='en-US', tz=360)

# 🔹 Trend over time
def fetch_trend_data(keyword):
    kw_list = [keyword]
    pytrends.build_payload(kw_list, timeframe='today 12-m')

    data = pytrends.interest_over_time()

    if data.empty:
        return []

    data = data.reset_index()
    return data.to_dict(orient="records")


# 🔹 Region data
def fetch_region_data(keyword):
    kw_list = [keyword]
    pytrends.build_payload(kw_list)

    data = pytrends.interest_by_region()

    if data.empty:
        return []

    data = data.reset_index()
    return data.to_dict(orient="records")