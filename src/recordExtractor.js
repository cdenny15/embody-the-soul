export default function extractRecords(xmlDoc) {
    console.log('in record extractor!')
    const days = {}

    const records = xmlDoc.querySelectorAll('Record')

    records.forEach(record => {
        const type = record.getAttribute('type')
        const value = parseFloat(record.getAttribute('value'))
        const date = record.getAttribute('startDate').slice(0, 10)
        const start = new Date(record.getAttribute('startDate'))
        const end = new Date(record.getAttribute('endDate'))
        const rawValue = record.getAttribute('value')

        if (!days[date]) {
        days[date] = { date }
        }
    
        switch(type) {          //switch statement that maps xml values for normalizer to use
            case "HKQuantityTypeIdentifierStepCount":
                days[date].steps = (days[date].steps || 0) + value;
                break;
            case "HKQuantityTypeIdentifierActiveEnergyBurned":
                days[date].activeCalories = value;
                break;
            case "HKQuantityTypeIdentifierRestingHeartRate":
                days[date].restingHeartRate = value;
                break;
            case "HKQuantityTypeIdentifierHeartRateVariabilitySDNN":
                days[date].hrvMs = value;
                break;
            case "HKCategoryTypeIdentifierSleepAnalysis": //the value for this is not a direct number value. need to calculate it by subtracting start and end times and convert to hours
                if (rawValue == 'HKCategoryValueSleepAnalysInBed') {
                    const hours = (end - start) / (1000 * 60 * 60);
                    days[date].sleepHours = (days[date].sleepHours || 0) + hours;
                }
                break;
        }
    })
  return Object.values(days) // sort values later
}