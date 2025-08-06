#!/bin/bash

total=100
i=0
host="http://localhost:5000/api/users"

while [ $i -lt $total ]
do
  random_name="User_$(cat /dev/urandom | tr -dc 'a-zA-Z0-9' | fold -w 8 | head -n 1)"

  json_data="{\"name\":\"$random_name\"}"

  curl -X POST -H "Content-Type: application/json" -d "$json_data" $host

  i=$((i+1))

  sleep 0.1
done

echo "Создано $total пользователей"