import { describe, it, test, expect } from 'vitest'
import { extractRecords } from './recordExtractor'


const parser = new DOMParser()

describe('extractRecords', () => {
    test('extracts steps for a single day', () => {
        const xmlString = `
            <HealthData>
                <Record type="HKQuantityTypeIdentifierStepCount"
                        startDate="2024-03-01 08:00:00 -0400"
                        endDate="2024-03-01 08:30:00 -0400"
                        value="8400"/>
            </HealthData>`
        const xmlDoc = parser.parseFromString(xmlString, 'application/xml')
        const result = extractRecords(xmlDoc)
        expect(result[0].steps).toBe(8400)
        expect(result[0].date).toBe('2024-03-01')
    })

    test('extracts steps for multiple records on one day', () => {
        const xmlString = `
            <HealthData>
                <Record type="HKQuantityTypeIdentifierStepCount"
                        startDate="2024-03-01 08:00:00 -0400"
                        endDate="2024-03-01 08:30:00 -0400"
                        value="5000"/>
                <Record type="HKQuantityTypeIdentifierStepCount"
                        startDate="2024-03-01 12:00:00 -0400"
                        endDate="2024-03-01 12:30:00 -0400"
                        value="3400"/>
            </HealthData>`
        const xmlDoc = parser.parseFromString(xmlString, 'application/xml')
        const result = extractRecords(xmlDoc)
        expect (result[0].steps).toBe(8400)
    })

    test('separates records into different days', () => {
        const xmlString = `
            <HealthData>
                <Record type="HKQuantityTypeIdentifierStepCount"
                        startDate="2024-03-01 08:00:00 -0400"
                        endDate="2024-03-01 08:30:00 -0400"
                        value="5000"/>
                 <Record type="HKQuantityTypeIdentifierStepCount"
                        startDate="2024-03-02 08:00:00 -0400"
                        endDate="2024-03-02 08:30:00 -0400"
                        value="5000"/>
                <Record type="HKQuantityTypeIdentifierStepCount"
                        startDate="2024-03-03 08:00:00 -0400"
                        endDate="2024-03-03 08:30:00 -0400"
                        value="5000"/>       
                <Record type="HKQuantityTypeIdentifierStepCount"
                        startDate="2024-03-01 12:00:00 -0400"
                        endDate="2024-03-01 12:30:00 -0400"
                        value="3400"/>
            </HealthData>`
        const xmlDoc = parser.parseFromString(xmlString, 'application/xml')
        const result = extractRecords(xmlDoc)
        expect (result.length).toBe(3)
        expect (result[0].steps).toBe(8400)
        expect (result[0].steps).toBe(8400)
        expect (result[0].steps).toBe(8400)
    })

})