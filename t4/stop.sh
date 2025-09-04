if [ -n "$addr" ]; then
    : "${sshport:=22}";
    
    set -x;
    
    ssh -p $sshport $addr <<'ENDSSH' 
cd /var/www/ && 
docker compose stop &&
docker compose rm -f &&
docker image rm $(docker image ls -a);
ENDSSH
else
    echo "'addr' should be provided in the form {user}@{host}";
fi
