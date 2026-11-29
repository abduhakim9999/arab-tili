#!/bin/bash
# stdin: "session gen signature" ; sess99v.txt dan nom topiladi
EXP=${EXP:-1795903200}
while read s g sig; do
  [ -z "$s" ] && continue
  n=$(awk -v s=$s '$2==s{print $1}' sess99v.txt)
  mkdir -p $(dirname $n)
  curl -s -o $n.mp3 "https://elevenlabsusercontent.com/database/workspace/db214fce47e04b9db123d9f92cf01ccc/content_generation/$s/$g/content.mp3?Expires=$EXP&KeyName=assets-cdn-key-1&Signature=$sig"
  echo "$n $(stat -c %s $n.mp3)"
done
