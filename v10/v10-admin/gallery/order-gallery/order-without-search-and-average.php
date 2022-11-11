<?php

$selectWinnersOnly = '';
if (!empty($_POST['cg_show_only_winners'])) {
    $selectWinnersOnly = " AND Winner = 1 ";
}

$selectActiveOnly = '';

if (!empty($_POST['cg_show_only_active'])) {
    $selectActiveOnly = " AND Active = 1 ";
}

$selectInactiveOnly = '';

if (!empty($_POST['cg_show_only_inactive'])) {
    $selectInactiveOnly = " AND Active = 0 ";
}

$customOrder = '';

if ($order=='custom') {
    $selectSQL = $wpdb->get_results("SELECT * FROM $tablename WHERE GalleryID = '$GalleryID' $selectWinnersOnly$selectActiveOnly$selectInactiveOnly ORDER BY PositionNumber ASC, id DESC LIMIT $start, $step ");
}

if ($order == 'date_desc') {
    $selectSQL = $wpdb->get_results("SELECT * FROM $tablename WHERE GalleryID = '$GalleryID' $selectWinnersOnly$selectActiveOnly$selectInactiveOnly ORDER BY id DESC LIMIT $start, $step ");
}

if ($order == 'date_asc') {
    $selectSQL = $wpdb->get_results("SELECT * FROM $tablename WHERE GalleryID = '$GalleryID' $selectWinnersOnly$selectActiveOnly$selectInactiveOnly ORDER BY id ASC LIMIT $start, $step ");
}

if ($order == 'rating_desc') {
    if ($AllowRating>=12 && $AllowRating<=20) {

        $sumCountR = "SUM( ";

        for($iR=1;$iR<=$AllowRating-10;$iR++){
            if($iR==1){
                $sumCountR .= "CASE WHEN $tablenameIP.pid > 0 AND $tablenameIP.Rating = '$iR' AND $tablename.id = $tablenameIP.pid THEN 1 ELSE 0 END";
            }else{
                $sumCountR .= " + CASE WHEN $tablenameIP.pid > 0 AND $tablenameIP.Rating = '$iR' AND $tablename.id = $tablenameIP.pid THEN 1 ELSE 0 END";
            }
        }

        $sumCountR .= " ) AS CountRtotalCount";

        $selectSQL = $wpdb->get_results( "SELECT CountRtotalCount, $fieldsToSelectString  from (SELECT DISTINCT $tablename.*, $tablenameIP.pid, $sumCountR,
                  (
                   CASE WHEN NOT EXISTS(SELECT NULL FROM $tablenameIP WHERE $tablename.id = $tablenameIP.pid)
                      THEN 1
                      ELSE 0
                   END 
                  ) AS CountRnotExists
                        FROM $tablenameIP, $tablename WHERE 
                        ($tablename.id = $tablenameIP.pid AND $tablename.GalleryID = $GalleryID AND $tablenameIP.Rating > 0 $selectWinnersOnly$selectActiveOnly$selectInactiveOnly) OR 
                        ($tablename.id != $tablenameIP.pid AND $tablename.GalleryID = $GalleryID $selectWinnersOnly$selectActiveOnly$selectInactiveOnly)
                        GROUP BY $tablename.id) AS CountRtotalDataCollect 
                        GROUP BY id ORDER BY CountRtotalCount DESC, id DESC LIMIT $start, $step
         " );

    }
    if ($AllowRating == 2) {
/*        $selectSQL = $wpdb->get_results("SELECT * FROM $tablename WHERE GalleryID = '$GalleryID' $selectWinnersOnly$selectActiveOnly$selectInactiveOnly ORDER BY CountS DESC, rowid DESC LIMIT $start, $step ");*/

/*        $sumCountR = "SUM(
                  CASE WHEN $tablenameIP.pid > 0 AND $tablenameIP.Rating = '1' AND $tablename.id = $tablenameIP.pid THEN 1 ELSE 0 END +
                  CASE WHEN $tablenameIP.pid > 0 AND $tablenameIP.Rating = '2' AND $tablename.id = $tablenameIP.pid THEN 2 ELSE 0 END +
                  CASE WHEN $tablenameIP.pid > 0 AND $tablenameIP.Rating = '3' AND $tablename.id = $tablenameIP.pid THEN 3 ELSE 0 END +
                  CASE WHEN $tablenameIP.pid > 0 AND $tablenameIP.Rating = '4' AND $tablename.id = $tablenameIP.pid THEN 4 ELSE 0 END +
                  CASE WHEN $tablenameIP.pid > 0 AND $tablenameIP.Rating = '5' AND $tablename.id = $tablenameIP.pid THEN 5 ELSE 0 END
                  ) AS CountRtotalSum$sumCountRaddManipTotalSum SUM(
                  CASE WHEN $tablenameIP.pid > 0 AND $tablenameIP.Rating = '1' AND $tablename.id = $tablenameIP.pid THEN 1 ELSE 0 END +
                  CASE WHEN $tablenameIP.pid > 0 AND $tablenameIP.Rating = '2' AND $tablename.id = $tablenameIP.pid THEN 1 ELSE 0 END +
                  CASE WHEN $tablenameIP.pid > 0 AND $tablenameIP.Rating = '3' AND $tablename.id = $tablenameIP.pid THEN 1 ELSE 0 END +
                  CASE WHEN $tablenameIP.pid > 0 AND $tablenameIP.Rating = '4' AND $tablename.id = $tablenameIP.pid THEN 1 ELSE 0 END +
                  CASE WHEN $tablenameIP.pid > 0 AND $tablenameIP.Rating = '5' AND $tablename.id = $tablenameIP.pid THEN 1 ELSE 0 END
                  ) AS CountRtotalCount$sumCountRaddManipTotalCount";*/

        $sumCountS = "SUM( CASE WHEN $tablenameIP.pid > 0 AND $tablenameIP.RatingS = '1' AND $tablename.id = $tablenameIP.pid THEN 1 ELSE 0 END) AS CountStotalCount";

        $selectSQL = $wpdb->get_results( "SELECT CountStotalCount, $fieldsToSelectString  from (SELECT DISTINCT $tablename.*, $tablenameIP.pid, $sumCountS,
                  (
                   CASE WHEN NOT EXISTS(SELECT NULL FROM $tablenameIP WHERE $tablename.id = $tablenameIP.pid)
                      THEN 1
                      ELSE 0
                   END 
                  ) AS CountSnotExists
                        FROM $tablenameIP, $tablename WHERE 
                        ($tablename.id = $tablenameIP.pid AND $tablename.GalleryID = $GalleryID AND $tablenameIP.RatingS > 0 $selectWinnersOnly$selectActiveOnly$selectInactiveOnly) OR 
                        ($tablename.id != $tablenameIP.pid AND $tablename.GalleryID = $GalleryID $selectWinnersOnly$selectActiveOnly$selectInactiveOnly)
                        GROUP BY $tablename.id) AS CountStotalDataCollect 
                        GROUP BY id ORDER BY CountStotalCount DESC, id DESC LIMIT $start, $step
                        " );

/*        var_dump("SELECT CountStotalCount, $fieldsToSelectString  from (SELECT DISTINCT $tablename.*, $tablenameIP.pid, $sumCountS,
                  (
                   CASE WHEN NOT EXISTS(SELECT NULL FROM $tablenameIP WHERE $tablename.id = $tablenameIP.pid)
                      THEN 1
                      ELSE 0
                   END 
                  ) AS CountSnotExists
                        FROM $tablenameIP, $tablename WHERE 
                        ($tablename.id = $tablenameIP.pid AND $tablename.GalleryID = $GalleryID AND $tablenameIP.RatingS > 0 $selectWinnersOnly$selectActiveOnly$selectInactiveOnly) OR 
                        ($tablename.id != $tablenameIP.pid AND $tablename.GalleryID = $GalleryID $selectWinnersOnly$selectActiveOnly$selectInactiveOnly)
                        GROUP BY $tablename.id) AS CountStotalDataCollect 
                        GROUP BY id ORDER BY CountStotalCount DESC, id DESC LIMIT $start, $step
                        ");

       echo "<pre>";
        print_r($selectSQL);
        echo "</pre>";
        die;*/

    }
}



if ($order == 'rating_asc') {
    if ($AllowRating>=12 && $AllowRating<=20) {

        $sumCountR = "SUM( ";

        for($iR=1;$iR<=$AllowRating-10;$iR++){
            if($iR==1){
                $sumCountR .= "CASE WHEN $tablenameIP.pid > 0 AND $tablenameIP.Rating = '$iR' AND $tablename.id = $tablenameIP.pid THEN 1 ELSE 0 END";
            }else{
                $sumCountR .= " + CASE WHEN $tablenameIP.pid > 0 AND $tablenameIP.Rating = '$iR' AND $tablename.id = $tablenameIP.pid THEN 1 ELSE 0 END";
            }
        }

        $sumCountR .= " ) AS CountRtotalCount";

        $selectSQL = $wpdb->get_results( "SELECT CountRtotalCount, $fieldsToSelectString  from (SELECT DISTINCT $tablename.*, $tablenameIP.pid, $sumCountR,
                  (
                   CASE WHEN NOT EXISTS(SELECT NULL FROM $tablenameIP WHERE $tablename.id = $tablenameIP.pid)
                      THEN 1
                      ELSE 0
                   END 
                  ) AS CountRnotExists
                        FROM $tablenameIP, $tablename WHERE 
                        ($tablename.id = $tablenameIP.pid AND $tablename.GalleryID = $GalleryID AND $tablenameIP.Rating > 0 $selectWinnersOnly$selectActiveOnly$selectInactiveOnly) OR 
                        ($tablename.id != $tablenameIP.pid AND $tablename.GalleryID = $GalleryID $selectWinnersOnly$selectActiveOnly$selectInactiveOnly)
                        GROUP BY $tablename.id) AS CountRtotalDataCollect 
                        GROUP BY id ORDER BY CountRtotalCount ASC, id ASC LIMIT $start, $step
         " );

    }
    if ($AllowRating == 2) {
/*        $selectSQL = $wpdb->get_results("SELECT * FROM $tablename WHERE GalleryID = '$GalleryID' $selectWinnersOnly$selectActiveOnly$selectInactiveOnly ORDER BY CountS ASC, rowid DESC LIMIT $start, $step ");*/

    $sumCountS = "SUM( CASE WHEN $tablenameIP.pid > 0 AND $tablenameIP.RatingS = '1' AND $tablename.id = $tablenameIP.pid THEN 1 ELSE 0 END) AS CountStotalCount";

    $selectSQL = $wpdb->get_results( "SELECT CountStotalCount, $fieldsToSelectString  from (SELECT DISTINCT $tablename.*, $tablenameIP.pid, $sumCountS,
              (
               CASE WHEN NOT EXISTS(SELECT NULL FROM $tablenameIP WHERE $tablename.id = $tablenameIP.pid)
                  THEN 1
                  ELSE 0
               END 
              ) AS CountSnotExists
                    FROM $tablenameIP, $tablename WHERE 
                    ($tablename.id = $tablenameIP.pid AND $tablename.GalleryID = $GalleryID AND $tablenameIP.RatingS > 0 $selectWinnersOnly$selectActiveOnly$selectInactiveOnly) OR 
                    ($tablename.id != $tablenameIP.pid AND $tablename.GalleryID = $GalleryID $selectWinnersOnly$selectActiveOnly$selectInactiveOnly)
                    GROUP BY $tablename.id) AS CountStotalDataCollect 
                    GROUP BY id ORDER BY CountStotalCount ASC, id ASC LIMIT $start, $step
                    " );
    }
}

if ($order == 'rating_desc_with_manip') {
    if ($AllowRating>=12 && $AllowRating<=20) {

        $sumCountR = "SUM( ";

        for($iR=1;$iR<=$AllowRating-10;$iR++){
            if($iR==1){
                $sumCountR .= "CASE WHEN $tablenameIP.pid > 0 AND $tablenameIP.Rating = '$iR' AND $tablename.id = $tablenameIP.pid THEN 1 ELSE 0 END";
            }else{
                $sumCountR .= " + CASE WHEN $tablenameIP.pid > 0 AND $tablenameIP.Rating = '$iR' AND $tablename.id = $tablenameIP.pid THEN 1 ELSE 0 END";
            }
        }

        $sumCountR .= " ) AS CountRtotalCount, ( ";

        for($iR=1;$iR<=$AllowRating-10;$iR++){
            if($iR==1){
                $sumCountR .= "$tablename.addCountR$iR";
            }else{
                $sumCountR .= " + $tablename.addCountR$iR";
            }
        }

        $sumCountR .= " ) AS CountRtotalCountAdd";

        $selectSQL = $wpdb->get_results( "SELECT (CountRtotalCount+CountRtotalCountAdd) AS CountRtotalCountWithManip, $fieldsToSelectString  from (SELECT DISTINCT $tablename.*, $tablenameIP.pid, $sumCountR,
                  (
                   CASE WHEN NOT EXISTS(SELECT NULL FROM $tablenameIP WHERE $tablename.id = $tablenameIP.pid)
                      THEN 1
                      ELSE 0
                   END 
                  ) AS CountRnotExists
                        FROM $tablenameIP, $tablename WHERE 
                        ($tablename.id = $tablenameIP.pid AND $tablename.GalleryID = $GalleryID AND $tablenameIP.Rating > 0 $selectWinnersOnly$selectActiveOnly$selectInactiveOnly) OR 
                        ($tablename.id != $tablenameIP.pid AND $tablename.GalleryID = $GalleryID $selectWinnersOnly$selectActiveOnly$selectInactiveOnly)
                        GROUP BY $tablename.id) AS CountRtotalDataCollectWithManip
                        GROUP BY id ORDER BY CountRtotalCountWithManip DESC, id DESC LIMIT $start, $step
         " );

    }
    if ($AllowRating == 2) {
        $sumCountS = "SUM( CASE WHEN $tablenameIP.pid > 0 AND $tablenameIP.RatingS = '1' AND $tablename.id = $tablenameIP.pid THEN 1 ELSE 0 END) AS CountStotalCount, ($tablename.addCountS*1) AS CountStotalCountAdd";

        $selectSQL = $wpdb->get_results( "SELECT (CountStotalCount+CountStotalCountAdd) AS CountStotalCountWithManip, $fieldsToSelectString  from (SELECT DISTINCT $tablename.*, $tablenameIP.pid, $sumCountS,
                  (
                   CASE WHEN NOT EXISTS(SELECT NULL FROM $tablenameIP WHERE $tablename.id = $tablenameIP.pid)
                      THEN 1
                      ELSE 0
                   END 
                  ) AS CountSnotExists
                        FROM $tablenameIP, $tablename WHERE 
                        ($tablename.id = $tablenameIP.pid AND $tablename.GalleryID = $GalleryID AND $tablenameIP.RatingS > 0 $selectWinnersOnly$selectActiveOnly$selectInactiveOnly) OR 
                        ($tablename.id != $tablenameIP.pid AND $tablename.GalleryID = $GalleryID $selectWinnersOnly$selectActiveOnly$selectInactiveOnly)
                        GROUP BY $tablename.id) AS CountStotalDataCollectWithManip 
                        GROUP BY id ORDER BY CountStotalCountWithManip DESC, id DESC LIMIT $start, $step
          " );
    }
}

if ($order == 'rating_asc_with_manip') {
    if ($AllowRating>=12 && $AllowRating<=20) {
        $sumCountR = "SUM( ";

        for($iR=1;$iR<=$AllowRating-10;$iR++){
            if($iR==1){
                $sumCountR .= "CASE WHEN $tablenameIP.pid > 0 AND $tablenameIP.Rating = '$iR' AND $tablename.id = $tablenameIP.pid THEN 1 ELSE 0 END";
            }else{
                $sumCountR .= " + CASE WHEN $tablenameIP.pid > 0 AND $tablenameIP.Rating = '$iR' AND $tablename.id = $tablenameIP.pid THEN 1 ELSE 0 END";
            }
        }

        $sumCountR .= " ) AS CountRtotalCount, ( ";

        for($iR=1;$iR<=$AllowRating-10;$iR++){
            if($iR==1){
                $sumCountR .= "$tablename.addCountR$iR";
            }else{
                $sumCountR .= " + $tablename.addCountR$iR";
            }
        }

        $sumCountR .= " ) AS CountRtotalCountAdd";

        $selectSQL = $wpdb->get_results( "SELECT (CountRtotalCount+CountRtotalCountAdd) AS CountRtotalCountWithManip, $fieldsToSelectString  from (SELECT DISTINCT $tablename.*, $tablenameIP.pid, $sumCountR,
                  (
                   CASE WHEN NOT EXISTS(SELECT NULL FROM $tablenameIP WHERE $tablename.id = $tablenameIP.pid)
                      THEN 1
                      ELSE 0
                   END 
                  ) AS CountRnotExists
                        FROM $tablenameIP, $tablename WHERE 
                        ($tablename.id = $tablenameIP.pid AND $tablename.GalleryID = $GalleryID AND $tablenameIP.Rating > 0 $selectWinnersOnly$selectActiveOnly$selectInactiveOnly) OR 
                        ($tablename.id != $tablenameIP.pid AND $tablename.GalleryID = $GalleryID $selectWinnersOnly$selectActiveOnly$selectInactiveOnly)
                        GROUP BY $tablename.id) AS CountRtotalDataCollectWithManip
                        GROUP BY id ORDER BY CountRtotalCountWithManip ASC, id ASC LIMIT $start, $step
         " );
    }
    if ($AllowRating == 2) {
        $sumCountS = "SUM( CASE WHEN $tablenameIP.pid > 0 AND $tablenameIP.RatingS = '1' AND $tablename.id = $tablenameIP.pid THEN 1 ELSE 0 END) AS CountStotalCount, ($tablename.addCountS*1) AS CountStotalCountAdd";

        $selectSQL = $wpdb->get_results( "SELECT (CountStotalCount+CountStotalCountAdd) AS CountStotalCountWithManip, $fieldsToSelectString  from (SELECT DISTINCT $tablename.*, $tablenameIP.pid, $sumCountS,
                  (
                   CASE WHEN NOT EXISTS(SELECT NULL FROM $tablenameIP WHERE $tablename.id = $tablenameIP.pid)
                      THEN 1
                      ELSE 0
                   END 
                  ) AS CountSnotExists
                        FROM $tablenameIP, $tablename WHERE 
                        ($tablename.id = $tablenameIP.pid AND $tablename.GalleryID = $GalleryID AND $tablenameIP.RatingS > 0 $selectWinnersOnly$selectActiveOnly$selectInactiveOnly) OR 
                        ($tablename.id != $tablenameIP.pid AND $tablename.GalleryID = $GalleryID $selectWinnersOnly$selectActiveOnly$selectInactiveOnly)
                        GROUP BY $tablename.id) AS CountStotalDataCollectWithManip 
                        GROUP BY id ORDER BY CountStotalCountWithManip ASC, id ASC LIMIT $start, $step
          " );
    }
}

if ($order == 'comments_desc') {
    $selectSQL = $wpdb->get_results("SELECT * FROM $tablename WHERE GalleryID = '$GalleryID' $selectWinnersOnly$selectActiveOnly$selectInactiveOnly ORDER BY CountC DESC, id DESC LIMIT $start, $step ");
}

if ($order == 'comments_asc') {
    $selectSQL = $wpdb->get_results("SELECT * FROM $tablename WHERE GalleryID = '$GalleryID' $selectWinnersOnly$selectActiveOnly$selectInactiveOnly ORDER BY CountC ASC, id DESC LIMIT $start, $step ");
}

?>