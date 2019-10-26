<?php

if(!empty($_POST['ipId'])){

    $collect = '';
    $collectIds = array();

    $collectCountS = 0;
    $collectCountR = 0;
    $collectRating = 0; // sum of five stars ratingsecho


    foreach($_POST['ipId'] as $ipId => $ratingHeight){

        if($collect==''){
            $collect .= "id = %d";
            $collectIds[] = $ipId;
        }else{
            $collect .= " OR id = %d";
            $collectIds[] = $ipId;
        }

        if(key($ratingHeight)=='RatingS'){$collectCountS = $collectCountS + 1;}
        if(key($ratingHeight)=='Rating'){
            $collectCountR = $collectCountR + 1;
            $collectRating = $collectRating + $ratingHeight['Rating'];
        }

    }


    $wpdb->query($wpdb->prepare(
        "DELETE FROM $tablename_ip WHERE $collect",$collectIds
    ));

    $newCountS = intval($imageData->CountS)-$collectCountS;
    $newCountR = intval($imageData->CountR)-$collectCountR;
    $newRating = intval($imageData->Rating)-$collectRating;

    $wpdb->update(
        "$tablename",
        array('CountS' => $newCountS, 'CountR' => $newCountR, 'Rating' => $newRating),
        array('id' => $imageId),
        array('%d','%d','%d'),
        array('%d')
    );

    $wp_upload_dir = wp_upload_dir();
    $imageDataFile = $wp_upload_dir['basedir'].'/contest-gallery/gallery-id-'.$GalleryID.'/json/image-data/image-data-'.$imageId.'.json';
    $imagesDataFile = $wp_upload_dir['basedir'].'/contest-gallery/gallery-id-'.$GalleryID.'/json/'.$GalleryID.'-images.json';

    // changes image data
    $fp = fopen($imageDataFile, 'r');
    $imageDataArray = json_decode(fread($fp, filesize($imageDataFile)),true);
    fclose($fp);

    $imageDataArray['CountS'] = $newCountS;
    $imageDataArray['CountR'] = $newCountR;
    $imageDataArray['Rating'] = $newRating;

    $fp = fopen($imageDataFile, 'w');
    fwrite($fp, json_encode($imageDataArray));
    fclose($fp);
    // changes image data --- END

    // changes images data
    $fp = fopen($imagesDataFile, 'r');
    $imagesDataArray = json_decode(fread($fp, filesize($imagesDataFile)),true);
    fclose($fp);

    $imagesDataArray[$imageId]['CountS'] = $newCountS;
    $imagesDataArray[$imageId]['CountR'] = $newCountR;
    $imagesDataArray[$imageId]['Rating'] = $newRating;

    $fp = fopen($imagesDataFile, 'w');
    fwrite($fp, json_encode($imagesDataArray));
    fclose($fp);
    // changes images data --- END

}