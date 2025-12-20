<?php
 $response = file_get_contents("https://api.wynncraft.com/v3/guild/prefix/RARO");
header('content-type: application/json');
header('status: 201');
echo $response;
