<?php

if(!function_exists('cg1l_sanitize_files')){

    function cg1l_sanitize_files($FILES,$keyFiles = 'data',$allowedImageSize = 0, $galeryIDuser = '0') {

        if(empty($FILES[$keyFiles])){

            ?>

            <script data-cg-processing="true">

                var gid = <?php echo json_encode($galeryIDuser);?>;
                cgJsData[gid].vars.upload.doneUploadFailed = true;
                cgJsData[gid].vars.upload.failMessage = <?php echo json_encode("Upload manipulation, no files sent");?>;

            </script>

            <?php

            echo "Upload manipulation, no files sent";
            die;

        }

        if(!function_exists('getimagesize')){

            ?>
            <script data-cg-processing="true">
                var gid = <?php echo json_encode($galeryIDuser);?>;
                cgJsData[gid].vars.upload.doneUploadFailed = true;
                cgJsData[gid].vars.upload.failMessage = <?php echo json_encode("You require getimagesize function to be available for your server to be able to upload");?>;
            </script>
            <?php

            echo "You require getimagesize function to be available for your server to be able to upload";
            die;

        }

        foreach($FILES[$keyFiles]['tmp_name'] as $key => $value){

            if(is_array($FILES[$keyFiles]['tmp_name'][$key])){// new processing
                $getimagesize = getimagesize($FILES[$keyFiles]['tmp_name'][$key][0]);
            }else{// old processing
                $getimagesize = getimagesize($FILES[$keyFiles]['tmp_name'][$key]);
            }

            if(empty($getimagesize)){
                ?>
                <script data-cg-processing="true">
                    var gid = <?php echo json_encode($galeryIDuser);?>;
                    cgJsData[gid].vars.upload.doneUploadFailed = true;
                    cgJsData[gid].vars.upload.failMessage = <?php echo json_encode("Only images allowed (jpg, png, gif), please do not manipulate");?>;
                </script>
                <?php
                echo "Only images allowed (jpg, png, gif), please do not manipulate";
                die;
            }else if(!empty($getimagesize['mime'])){
/*                if($getimagesize['mime']=='image/vnd.microsoft.icon'){
                    */?><!--
                    <script data-cg-processing="true">
                        var gid = <?php /*echo json_encode($galeryIDuser);*/?>;
                        cgJsData[gid].vars.upload.doneUploadFailed = true;
                        cgJsData[gid].vars.upload.failMessage = <?php /*echo json_encode("favicons are not allowed");*/?>;
                    </script>
                    --><?php
/*                    echo "favicons are not allowed";
                    die;
                }*/
            }

        }

        // only images allowed
        $allowedMimes = array(
            'jpg|jpeg|jpe' => 'image/jpeg',
            'gif'          => 'image/gif',
            'png'          => 'image/png',
            'ico'          => 'image/vnd.microsoft.icon'
        );

        foreach($FILES[$keyFiles]['name'] as $key => $value){

            if(is_array($FILES[$keyFiles]['tmp_name'][$key])){// new processing
                $FILES[$keyFiles]['name'][$key][0] = sanitize_file_name($FILES[$keyFiles]['name'][$key][0]);
                $fileInfo = wp_check_filetype(basename($FILES[$keyFiles]['name'][$key][0]), $allowedMimes);
            }else{// old processing
                $FILES[$keyFiles]['name'][$key] = sanitize_file_name($FILES[$keyFiles]['name'][$key]);
                $fileInfo = wp_check_filetype(basename($FILES[$keyFiles]['name'][$key]), $allowedMimes);
            }

            if(empty($fileInfo['ext']) OR empty($fileInfo['type'])){
                ?>
                <script data-cg-processing="true">
                    var gid = <?php echo json_encode($galeryIDuser);?>;
                    cgJsData[gid].vars.upload.doneUploadFailed = true;
                    cgJsData[gid].vars.upload.failMessage = <?php echo json_encode("This file type is not allowed, please do not manipulate");?>;
                </script>
                <?php
                echo "This file type is not allowed, please do not manipulate";die;
            }

        }

        if(!empty($allowedImageSize)){

            foreach($FILES[$keyFiles]['size'] as $key => $value){

                if(is_array($value)){
                    if($value[0]>$allowedImageSize){// new processing
                        ?>
                        <script data-cg-processing="true">
                            var gid = <?php echo json_encode($galeryIDuser);?>;
                            cgJsData[gid].vars.upload.doneUploadFailed = true;
                            cgJsData[gid].vars.upload.failMessage = <?php echo json_encode("File size higher then allowed file size");?>;
                        </script>
                        <?php
                        echo "File size higher then allowed file size";die;
                    }
                }else{
                    if($value>$allowedImageSize){// old processing
                        ?>
                        <script data-cg-processing="true">
                            var gid = <?php echo json_encode($galeryIDuser);?>;
                            cgJsData[gid].vars.upload.doneUploadFailed = true;
                            cgJsData[gid].vars.upload.failMessage = <?php echo json_encode("File size higher then allowed file size");?>;
                        </script>
                        <?php
                        echo "File size higher then allowed file size";die;
                    }
                }
            }
        }

        return $FILES;
    }
}



