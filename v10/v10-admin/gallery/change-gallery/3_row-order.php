<?php

//$count = @$_POST['count'];


// Reihenfolge der Bilder wechseln
// rowid aufbau
// row[$id][$Active]

if(!empty($rowids)){

    $order = 1;
    foreach($rowids as $key => $value){


        // UPDATE ROW
        $querySETrow .= " WHEN $key THEN ".$value[key($value)]."";
        $querySETaddRow .= "$key,";

    }

    $querySETaddRow = substr($querySETaddRow,0,-1);
    $querySETaddRow .= ")";

    $querySETrow .= $querySETaddRow;
    $updateSQL = $wpdb->query($querySETrow);

}

