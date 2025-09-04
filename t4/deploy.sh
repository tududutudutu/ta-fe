if [ -n "$addr" ]; then
    : "${sshport:=22}";
    
    set -x;
    
    ssh -p $sshport $addr <<'ENDSSH'
mkdir -p /var/www &&
rm -rf /var/www/{*,.*};
ENDSSH
    
    scp -P $sshport -r $(pwd)/* ${addr}:/var/www;
    
    ssh -p $sshport $addr <<'ENDSSH'
cd /var/www &&
docker compose rm -f && 
docker compose up --detach;
ENDSSH
else
    echo "'addr' should be provided in the form {user}@{host}";
fi
