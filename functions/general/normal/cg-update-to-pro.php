<?php
add_action('cg_update_to_pro_one_star','cg_update_to_pro_one_star');
if(!function_exists('cg_update_to_pro_one_star')){
    function cg_update_to_pro_one_star($galeryIDuser,$pictureID,$ratingFileData,$message){

        ?>
        <script data-cg-processing="true">

            var message = <?php echo json_encode($message);?>;
            var galeryIDuser = <?php echo json_encode($galeryIDuser);?>;
            var pictureID = <?php echo json_encode($pictureID);?>;
            var ratingFileData = <?php echo json_encode($ratingFileData);?>;

            cgJsClass.gallery.rating.setRatingOneStar(pictureID,0,false,galeryIDuser,false,false,ratingFileData);
            cgJsClass.gallery.function.message.show(message);

        </script>
        <?php


    }
}
add_action('cg_update_to_pro_five_stars','cg_update_to_pro_five_stars');
if(!function_exists('cg_update_to_pro_five_stars')){
    function cg_update_to_pro_five_stars($galeryIDuser,$pictureID,$ratingFileData,$isFromSingleView,$message){
        ?>
        <script data-cg-processing="true">

            var message = <?php echo json_encode($message);?>;
            var galeryIDuser = <?php echo json_encode($galeryIDuser);?>;
            var pictureID = <?php echo json_encode($pictureID);?>;
            var isFromSingleView = <?php echo json_encode($isFromSingleView);?>;
            var ratingFileData = <?php echo json_encode($ratingFileData);?>;

            cgJsClass.gallery.rating.setRatingFiveStar(pictureID,0,0,false,galeryIDuser,false,false,ratingFileData,isFromSingleView);
            cgJsClass.gallery.function.message.show(message);

        </script>
        <?php
    }
}

//Notice: Undefined offset: 1 in /home3/ralphpayne/public_html/wp-content/plugins/contest-gallery/v10/v10-admin/gallery/wp-uploader.php on line 45

//Notice: getimagesize(): Read error! in /home3/ralphpayne/public_html/wp-content/plugins/contest-gallery/v10/v10-admin/gallery/wp-uploader.php on line 64
