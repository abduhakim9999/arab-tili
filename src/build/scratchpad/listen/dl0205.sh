#!/bin/bash
# 2–5 Луғат: stdin "nom session generation signature expires" -> nom.mp3 (sess0205v.txt dagi nom)
while read n s g sig exp; do
  [ -z "$n" ] && continue
  mkdir -p $(dirname $n)
  curl -s -o $n.mp3 "https://elevenlabsusercontent.com/database/workspace/db214fce47e04b9db123d9f92cf01ccc/content_generation/$s/$g/content.mp3?Expires=$exp&KeyName=assets-cdn-key-1&Signature=$sig"
  echo "$n $(stat -c %s $n.mp3)"
done
