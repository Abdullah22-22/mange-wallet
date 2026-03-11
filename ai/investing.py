## this file is responsible for downloading the stock data, enhancing it, saving it, and then building a prediction model to predict future stock prices. It also prints a summary of the results.
from datetime import datetime
from Sget import Cleandownloadeds
from Strain import enhance_final_data, save_final_datasets, build_improved_prediction_model, predict_prices_improved
import pandas as pd


#this is the file that has company names and tickers, it is used to download the stock data
data = 'save/companies.csv'

def downloader():
    ## this command will download the stock data and clean it, it will return a dataframe with the cleaned data and a list of failed tickers
    try:
         all_data = Cleandownloadeds(data)
         print(f"Downloaded: {len(all_data)} ")
    except Exception as e:
        print(f"Download failed: {e}")
        return None

    if not all_data:
        print("No data downloaded")
        return None
    try:
        df = pd.DataFrame(all_data)
        df = enhance_final_data(df)
        print(f"Enhanced: {len(df)} records")
    except Exception as e:
        print(f"Enhancement failed: {e}")
        return None
    
    try:
        save_final_datasets(df, [])
        df.to_csv(f'save/predictions.csv', )
        print(f"Saved to save/ folder")
    except Exception as e:
        print(f"Save failed: {e}")
        return None
    

    try:        
        models, scalers, features = build_improved_prediction_model(df, save_trained=True)
        if models:
            predictions = predict_prices_improved(df, models, scalers, features)
            if not predictions.empty:
                df = df.merge(predictions, on='ticker', how='left')
                print(f"Predicted prices for {len(predictions)} stocks")
            else:
                print("No predictions generated")
        else:
            print("Could not train model")
    except Exception as e:
        print(f"Prediction step failed: {e}")


if __name__ == "__main__":
    downloader()