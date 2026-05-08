import JSZip from 'jszip'
import extractRecords from './recordExtractor'
import normalize  from './parser'
import normalizeDay  from './parser'
// adding comment for develop
const parser = new DOMParser()

export default async function parseHealthFile(file){ // refactor function
        console.log('in file parser!')
    // step 1: read file into ArrayBuffer
        const arrayBuffer = await new Promise((resolve, reject) => {
            const reader = new FileReader()
            reader.onload = (e) => resolve(e.target.result)
            reader.onerror = reject
            reader.readAsArrayBuffer(file)
        })
    // step 2: unzip with JSZip
    const zip = await JSZip.loadAsync(arrayBuffer)
    console.log('folder unzipped')
    // step 3: extract XML string
    const xmlFile = zip.file('apple_health_export/export.xml')
    console.log('file opening')
    console.log('File size:', xmlFile._data.uncompressedSize / 1024 / 1024, 'MB')
    const xmlString = await xmlFile.async('string')
     console.log('async string')
    // step 4: parse XML into DOM
    const xmlDoc = parser.parseFromString(xmlString, 'application/xml')
    // step 5: extract records
    const result = extractRecords(xmlDoc)
    // step 6: normalize each day
    const normalized = result.map(day => normalizeDay(day))
    // return normalized days array
    return normalized
}