<?php

add_action('cg_json_upload_form_info_data_files','cg_json_upload_form_info_data_files');

function cg_json_upload_form_info_data_files($GalleryID,$idsToCopyStringCollect = null){

    global $wpdb;

    $tablename = $wpdb->prefix . "contest_gal1ery";
    $tablename_form_input = $wpdb->prefix . "contest_gal1ery_f_input";
    $tablename_options_visual = $wpdb->prefix . "contest_gal1ery_options_visual";
    $tablename_entries = $wpdb->prefix . "contest_gal1ery_entries";

    $wp_upload_dir = wp_upload_dir();
    $jsonUpload = $wp_upload_dir['basedir'].'/contest-gallery/gallery-id-'.$GalleryID.'/json';

    if(!is_dir($jsonUpload)){
        mkdir($jsonUpload,0755,true);
    }


    $f_InputForGallery = $wpdb->get_var("SELECT Field1IdGalleryView FROM $tablename_options_visual WHERE GalleryID = $GalleryID ORDER BY id DESC LIMIT 1");

    $singleViewOrderDataJson = $wpdb->get_results("SELECT id, Field_Type, Field_Order, Field_Content FROM $tablename_form_input WHERE GalleryID = $GalleryID AND Show_Slider = 1 AND Active = 1 ORDER BY Field_Order DESC");

    $selectEntriesQuery = '';
    $fieldTitlesArray = array();
    $fieldIdsArray = array();
    $fieldInputIdsArray = array();


    foreach($singleViewOrderDataJson as $row){

        $row->Field_Content = unserialize($row->Field_Content);
        $row->Field_Content = $row->Field_Content["titel"];
        $fieldTitlesArray[$row->id] = $row->Field_Content;
        $fieldIdsArray[] = $row->id;
        $fieldInputIdsArray[$row->id] = array();
        $fieldInputIdsArray[$row->id]['Show_Slider'] = true;
        $fieldInputIdsArray[$row->id]['Show_Gallery'] = false;

        $selectEntriesQuery .= $tablename_entries.'.f_input_id = '.$row->id.' OR ';

    }

    if(!empty($f_InputForGallery)){
        if(!in_array($f_InputForGallery,$fieldIdsArray)){
            $selectEntriesQuery .= $tablename_entries.'.f_input_id = '.$f_InputForGallery;

            $fieldInputIdsArray[$f_InputForGallery] = array();
            $fieldInputIdsArray[$f_InputForGallery]['Show_Slider'] = false;
            $fieldInputIdsArray[$f_InputForGallery]['Show_Gallery'] = true;

        }else{
            $selectEntriesQuery = substr($selectEntriesQuery,0,strlen($selectEntriesQuery)-4);
            $fieldInputIdsArray[$f_InputForGallery]['Show_Gallery'] = true;
        }
    }else{
        $selectEntriesQuery = substr($selectEntriesQuery,0,strlen($selectEntriesQuery)-4);
    }

    if(!empty($selectEntriesQuery)){
        $selectEntriesQuery = "AND ($selectEntriesQuery)";
    }

    if(!empty($idsToCopyStringCollect)){
        $query = "SELECT  $tablename_entries.f_input_id, $tablename_entries.pid, $tablename_entries.Short_Text, $tablename_entries.Long_Text, $tablename_entries.Field_Type FROM $tablename_entries, $tablename_form_input WHERE $tablename_entries.f_input_id = $tablename_form_input.id $selectEntriesQuery AND $tablename_entries.GalleryID = $GalleryID AND ($idsToCopyStringCollect) ORDER BY $tablename_entries.pid DESC";
    }else{
        $query = "SELECT  $tablename_entries.f_input_id, $tablename_entries.pid, $tablename_entries.Short_Text, $tablename_entries.Long_Text, $tablename_entries.Field_Type FROM $tablename_entries, $tablename_form_input WHERE $tablename_entries.f_input_id = $tablename_form_input.id $selectEntriesQuery AND $tablename_entries.GalleryID = $GalleryID ORDER BY $tablename_entries.pid DESC";
    }

/*    echo "<pre>";
    print_r($selectEntriesQuery);
    echo "</pre>";
    echo "<br>";
    echo "<pre>";
    print_r($query);
    echo "</pre>";
    echo "<br>";*/

    $allEntriesForJson = $wpdb->get_results($query);

//    echo "<pre>";
  //  print_r($allEntriesForJson);
  //  echo "</pre>";

    $lastPid = '';
    $count = count($allEntriesForJson);
    $i = 1;

    if(!empty($allEntriesForJson)){
        foreach($allEntriesForJson as $row){

            // array kreieren falls noch nicht existiert damit keine unterdrücten fehler entstehen
            if(empty($arrayDataForImage)){
              $arrayDataForImage = array();
              $arrayDataForImage[$row->pid] = array();
            }

            // Dann muss nächste ID angefangen sein und es kann gespeichert werden
            // Falls letzer Datenbank Eintrag durchgegangen wird dann auch reingehen
            if($lastPid!=$row->pid && $lastPid != '' || $count == $i){

                if(!empty($arrayDataForImage[$lastPid])){

                    // wenn der letzte Eintrag ist dann muss nochmal gebildet werden weil noch nicht existiert weil am ende des loops gemacht wird
                    if($count==$i){

                        if(!empty($fieldInputIdsArray[$row->f_input_id])){

                            $arrayDataForImage[$lastPid][$row->f_input_id] = array();
                            $arrayDataForImage[$lastPid][$row->f_input_id]['field-type'] = $row->Field_Type;
                            $arrayDataForImage[$lastPid][$row->f_input_id]['field-title'] = $fieldTitlesArray[$row->f_input_id];
                            if(!empty($row->Long_Text)){
                                $arrayDataForImage[$lastPid][$row->f_input_id]['field-content'] = $row->Long_Text;
                            }else{
                                $arrayDataForImage[$lastPid][$row->f_input_id]['field-content'] = $row->Short_Text;
                            }

                        }

                    }

                    // gesammelten Array für eine PID schon mal speichern
                    $jsonFile = $wp_upload_dir['basedir'].'/contest-gallery/gallery-id-'.$GalleryID.'/json/image-info/image-info-'.$lastPid.'.json';
                    $fp = fopen($jsonFile, 'w');
                    fwrite($fp, json_encode($arrayDataForImage[$lastPid]));
                    fclose($fp);

                }

                unset($arrayDataForImage);
                $arrayDataForImage = array();
                $arrayDataForImage[$row->pid] = array();

            }

            if(!empty($fieldInputIdsArray[$row->f_input_id])){

                $arrayDataForImage[$row->pid][$row->f_input_id] = array();
                $arrayDataForImage[$row->pid][$row->f_input_id]['field-type'] = $row->Field_Type;
                $arrayDataForImage[$row->pid][$row->f_input_id]['field-title'] = $fieldTitlesArray[$row->f_input_id];
                if(!empty($row->Long_Text)){
                    $arrayDataForImage[$row->pid][$row->f_input_id]['field-content'] = $row->Long_Text;
                }else{
                    $arrayDataForImage[$row->pid][$row->f_input_id]['field-content'] = $row->Short_Text;
                }

            }

            $lastPid = $row->pid;
            $i++;

        }

    }else{

        // hier gehts weiter, leere files anlegen!!!!!!!!

        $allImageIDs = $wpdb->get_results("SELECT id FROM $tablename WHERE GalleryID = '$GalleryID' AND Active = '1'");

        if(!empty($allImageIDs)){

            $imageInfoJsonFolder = $wp_upload_dir['basedir'].'/contest-gallery/gallery-id-'.$GalleryID.'/json/image-info';

            foreach ($allImageIDs as $row) {
                $fp = fopen($imageInfoJsonFolder.'/image-info-'.$row->id.'.json', 'w');
                fwrite($fp, json_encode(array()));
                fclose($fp);

            }
        }

    }
 //   die;

}
