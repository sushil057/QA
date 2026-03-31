import http from 'k6/http'
import{check, sleep} from 'k6'
import {Trend, Counter} from 'k6/metrics'

const responsetime = new Trend('Response_time')
const totalrequests = new Counter('Total_requests')

export const options = {
    vus: 20,
    duration: '5s',
    thresholds: {
        http_reqs: ['count>40']
    }
    
}

export default function() {
    const getPosts = http.get('https://jsonplaceholder.typicode.com/posts')
    check(getPosts, {
        'Post request ran successfully': (r)=> r.status == 200,
    })

    responsetime.add(getPosts.timings.duration)
    totalrequests.add(1)
    sleep(1)
}