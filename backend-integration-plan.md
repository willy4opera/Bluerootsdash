# Backend Integration Plan

## Endpoints
1. **GET /api/fundraising-performance**
   - Returns fundraising performance data
   - Example Response:
     ```json
     [
       {
         "period": "string",
         "amount": "number",
         "goal": "number"
       }
     ]
     ```

2. **GET /api/geographic-breakdown**
   - Returns geographic breakdown data
   - Example Response:
     ```json
     [
       {
         "state": "string",
         "amount": "number",
         "percentage": "number"
       }
     ]
     ```

3. **GET /api/donation-sources**
   - Returns donation source data
   - Example Response:
     ```json
     [
       {
         "source": "string",
         "donations": "number",
         "amount": "number",
         "change": "number",
         "trend": "string"
       }
     ]
     ```

4. **GET /api/top-donors**
   - Returns top donors data
   - Example Response:
     ```json
     [
       {
         "name": "string",
         "amount": "number",
         "donations": "number",
         "type": "string"
       }
     ]
     ```

5. **GET /api/donor-demographics**
   - Returns donor demographics data
   - Example Response:
     ```json
     {
       "ageDistribution": [
         {
           "ageGroup": "string",
           "donors": "number",
           "avgDonation": "number"
         }
       ],
       "donationFrequency": [
         {
           "name": "string",
           "value": "number",
           "count": "number"
         }
       ],
       "geographicDistribution": [
         {
           "state": "string",
           "donors": "number",
           "percentage": "number"
         }
       ]
     }
     ```

6. **GET /api/key-metrics**
   - Returns key metrics data
   - Example Response:
     ```json
     {
       "totalFundsRaised": "number",
       "donationGrowthRate": "number",
       "averageDonation": "number",
       "activeDonors": "number",
       "recurringDonorsPercentage": "number"
     }
     ```

7. **GET /api/engagement-analytics**
   - Returns engagement analytics data
   - Example Response:
     ```json
     {
       "emailOpenRate": "number",
       "smsEngagement": "number",
       "socialMediaCTR": "number"
     }
     ```

## Integration Steps
1. Create API endpoints in the backend to serve the required data.
2. Update frontend components to fetch data from these endpoints.
3. Implement error handling and loading states in the frontend.
4. Test the integration thoroughly to ensure data consistency and performance.