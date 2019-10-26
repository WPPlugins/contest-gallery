<?php

?>
    <script>

        var index = <?php echo json_encode($galeryID) ?>;
        cgJsData[index].cgJsCountRuser = {};
        cgJsData[index].cgJsRatingUser = {};
        cgJsData[index].lastVotedUserImageId = 0;

    </script>
<?php


// registered users check
if(($options['general']['ShowOnlyUsersVotes']==1 or $options['general']['HideUntilVote']==1 or $options['pro']['MinusVote']==1) and $options['general']['CheckLogin']==1){

    if (is_user_logged_in()) {

        $countRuserId = $wpdb->get_results($wpdb->prepare(
            "
								SELECT *
								FROM $tablenameIP
								WHERE GalleryID = %d and WpUserId = %s and Rating > %d
							",
            $galeryID, $wpUserId, 0
        ));

        if (!empty($countRuserId)) {

            foreach ($countRuserId as $object) {
                ?>

                <script>

                    var index = <?php echo json_encode($galeryID) ?>;
                    var pid = <?php echo json_encode($object->pid);?>;
                    var rating = <?php echo json_encode($object->Rating);?>;

                    // wenn es bishierher gekommen ist, dann hat der user bereits das bild bewertet
                    // sollte es wieder eine id sein die der user schon mal bewertet hat, ann wir dieser eine 1 hinzugefügt
                    // cgJsCountSuserIp[pid] die der user nicht bewertet hat sind undefined
                    if (typeof cgJsData[index].cgJsCountRuser[pid] != 'undefined') {
                        var countR = parseInt(cgJsData[index].cgJsCountRuser[pid])+1;
                        var rating = parseInt(cgJsData[index].cgJsRatingUser[pid])+parseInt(rating);

                        cgJsData[index].cgJsCountRuser[pid] = countR;
                        cgJsData[index].cgJsRatingUser[pid] = rating;

                    }
                    else {
                        cgJsData[index].cgJsCountRuser[pid] = 1;
                        cgJsData[index].cgJsRatingUser[pid] = rating;
                    }

                    cgJsData[index].lastVotedUserImageId = pid;


                </script>

                <?php
            }

        }

    }

}
// cookie users check
else if (($options['general']['ShowOnlyUsersVotes']==1 or $options['general']['HideUntilVote']==1 or $options['pro']['MinusVote']==1) and $options['general']['CheckCookie']==1){

    if(isset($_COOKIE['contest-gal1ery-'.$galeryID.'-voting'])) {

        $countSuserCookie = $wpdb->get_results( $wpdb->prepare(
            "
							SELECT id, pid
							FROM $tablenameIP
							WHERE GalleryID = %d and CookieId = %s and Rating > %d ORDER BY id ASC
						",
            $galeryID,$_COOKIE['contest-gal1ery-'.$galeryID.'-voting'],0
        ) );

        if(count($countSuserCookie)){

            foreach($countSuserCookie as $object){

                ?>

                <script>


                    var index = <?php echo json_encode($galeryID) ?>;
                    var pid = <?php echo json_encode($object->pid);?>;
                    var rating = <?php echo json_encode($object->Rating);?>;

                    // wenn es bishierher gekommen ist, dann hat der user bereits das bild bewertet
                    // sollte es wieder eine id sein die der user schon mal bewertet hat, ann wir dieser eine 1 hinzugefügt
                    // cgJsCountSuserIp[pid] die der user nicht bewertet hat sind undefined
                    if (typeof cgJsData[index].cgJsCountRuser[pid] != 'undefined') {
                        var countR = parseInt(cgJsData[index].cgJsCountRuser[pid])+1;
                        var rating = parseInt(cgJsData[index].cgJsRatingUser[pid])+parseInt(rating);

                        cgJsData[index].cgJsCountRuser[pid] = countR;
                        cgJsData[index].cgJsRatingUser[pid] = rating;

                    }
                    else {
                        cgJsData[index].cgJsCountRuser[pid] = 1;
                        cgJsData[index].cgJsRatingUser[pid] = rating;
                    }

                    cgJsData[index].lastVotedUserImageId = pid;

                </script>

                <?php

            }

        }

    }


}
//IP check

else {


    $countRuserIp = $wpdb->get_results($wpdb->prepare(
        "
							SELECT *
							FROM $tablenameIP
							WHERE GalleryID = %d and IP = %s and Rating > %d
						",
        $galeryID, $userIP, 0
    ));

    if (!empty($countRuserIp)) {

        foreach ($countRuserIp as $object) {
            ?>

            <script>


                var index = <?php echo json_encode($galeryID) ?>;
                var pid = <?php echo json_encode($object->pid);?>;
                var rating = <?php echo json_encode($object->Rating);?>;

                // wenn es bishierher gekommen ist, dann hat der user bereits das bild bewertet
                // sollte es wieder eine id sein die der user schon mal bewertet hat, ann wir dieser eine 1 hinzugefügt
                // cgJsCountSuserIp[pid] die der user nicht bewertet hat sind undefined
                if (typeof cgJsData[index].cgJsCountRuser[pid] != 'undefined') {
                    var countR = parseInt(cgJsData[index].cgJsCountRuser[pid])+1;
                    var rating = parseInt(cgJsData[index].cgJsRatingUser[pid])+parseInt(rating);

                    cgJsData[index].cgJsCountRuser[pid] = countR;
                    cgJsData[index].cgJsRatingUser[pid] = rating;

                }
                else {
                    cgJsData[index].cgJsCountRuser[pid] = 1;
                    cgJsData[index].cgJsRatingUser[pid] = rating;
                }

                cgJsData[index].lastVotedUserImageId = pid;


            </script>

            <?php
        }

    }

}


