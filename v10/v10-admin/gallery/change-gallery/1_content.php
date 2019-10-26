<?php
// 1. ID
// 2. Feldreihenfolge
// 3. Feldart
// 4. Content

if (!empty($content)) {

    //echo "<br>content";

    // 1. Title des Feldes
    // 2. ID des Feldes in F_INPUT
    // 3. Feld Reihenfolge
    // 4. Feld Typ
    // 5. Feld Content 'short-text' oder 'long-text'

    foreach($content as $key => $arrayValue){

        if(@$_POST['chooseAction1']==2 or @$_POST['chooseAction1']==3){
            // wenn 2 oder 3, wurden die Activate zum deaktivieren oder löschen verwendet und können aus rows rausgenommen werden
            if(!empty($activate)){

                if(!empty($activate[$id])){
                    continue;
                }

            }

        }

        //reset Array first
        $imageInfoArray = array();
        $i = 0;

        foreach($arrayValue as $arrayKey => $value){

            /*                            echo "value";
                                        echo "<pre>";
                                        print_r($value);
                                        echo "</pre>";*/

            // 1. ID des Feldes in F_INPUT
            $formFieldTitle=sanitize_text_field($value['field-title']);
            // 2. Bild-ID und Uniuqe Form ID
            $imageId=intval($key);

            // 3. ID des Feldes in F_INPUT
            $formFieldId=intval($value['field-id']);
            $imageInfoArray[$formFieldId] = array();
            // 4. Feldreihenfolge
            $field_order=intval($value['field-order']);

            // 5. Feldart
            $field_type=sanitize_text_field($value['field-type']);

            $imageInfoArray[$formFieldId]['field-type'] = $field_type;
            $imageInfoArray[$formFieldId]['field-title'] = $formFieldTitle;


            // 6. Content
            if ($field_type=='text-f' OR $field_type=='email-f' OR $field_type=='select-f' OR $field_type=='url-f'){

                $field_content = stripslashes($value['short-text']);
                $field_content = sanitize_text_field(htmlspecialchars($field_content, ENT_QUOTES, 'UTF-8'));
                $checkEntries = $wpdb->get_results("SELECT 1 FROM $tablenameentries WHERE pid = '$imageId' AND f_input_id = '$formFieldId' LIMIT 1");



                $imageInfoArray[$formFieldId]['field-content'] = $field_content;


                if(!$checkEntries){

                    $wpdb->query( $wpdb->prepare(
                        "
									INSERT INTO $tablenameentries
									( id, pid, f_input_id, GalleryID, 
									Field_Type, Field_Order, Short_Text, Long_Text)
									VALUES ( %s,%d,%d,%d,
									%s,%d,%s,%s ) 
								",
                        '',$imageId,$formFieldId,$GalleryID,
                        $field_type,$field_order,$field_content,''
                    ) );

                }


                if($checkEntries){

                    $wpdb->update(
                        "$tablenameentries",
                        array(
                            'Short_Text' => "$field_content"
                        ),
                        array( 'pid' => $imageId, 'f_input_id' => $formFieldId  ),
                        array( '%s'	),
                        array( '%d','%d' )
                    );

                }


            }

            // 5. Content
            if ($field_type=='comment-f') {

                $field_content = stripslashes($value['long-text']);
                $field_content = nl2br(htmlspecialchars($field_content, ENT_QUOTES, 'UTF-8'));
                $field_content = $sanitize_textarea_field($field_content);

                $imageInfoArray[$formFieldId]['field-content'] = $field_content;

                $checkEntries = $wpdb->get_results("SELECT 1 FROM $tablenameentries WHERE pid = '$imageId' AND f_input_id = '$formFieldId' LIMIT 1");
                /*                                echo "<pre>";
                                                print_r('insert comment');
                                                print_r($field_content);
                                                echo "</pre>";*/
                if(!$checkEntries){

                    $wpdb->query( $wpdb->prepare(
                        "
									INSERT INTO $tablenameentries
									( id, pid, f_input_id, GalleryID, 
									Field_Type, Field_Order, Short_Text, Long_Text)
									VALUES ( %s,%d,%d,%d,
									%s,%d,%s,%s ) 
								",
                        '',$imageId,$formFieldId,$GalleryID,
                        $field_type,$field_order,'',$field_content
                    ) );


                }

                if($checkEntries){


                    $wpdb->update(
                        "$tablenameentries",
                        array(
                            'Long_Text' => "$field_content"
                        ),
                        array( 'pid' => $imageId, 'f_input_id' => $formFieldId ),
                        array( '%s'	),
                        array( '%d','%d'  )
                    );

                }



            }


            if(!in_array($formFieldId,$fieldsForFrontendArray)){
                unset($imageInfoArray[$formFieldId]);
            }

            $i++;

        }

        // rowid aufbau
        // row[$id][$Active]
        // nur dann inserten, wenn active ist!!!!
        // key($rowids[$imageId])==1 bedeutet, dass es schon aktiviert war und jetzt hier nochmal geschickt wird einfach
        // beutet, dass es jetzt gerade aktiviert wird!!!! !empty($activate[$imageId])
        if(key($rowids[$imageId])==1 or (!empty($activate[$imageId]) && $chooseAction1==1)){
            $jsonUploadImageInfoFile = $jsonUploadImageInfoDir.'/image-info-'.$imageId.'.json';
            $fp = fopen($jsonUploadImageInfoFile, 'w');
            fwrite($fp, json_encode($imageInfoArray));
            fclose($fp);
        }


    }


}