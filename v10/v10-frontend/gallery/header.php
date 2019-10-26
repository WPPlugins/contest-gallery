<?php

// View order here

//$selectGalleryLookOrder = $wpdb->get_results( "SELECT ThumbLookOrder, HeightLookOrder, RowLookOrder  FROM $tablenameOptions WHERE id = '$galeryID'" );

$ThumbLookOrder = $options['general']['ThumbLookOrder'];
$HeightLookOrder = $options['general']['HeightLookOrder'];
$RowLookOrder = $options['general']['RowLookOrder'];
$SliderLookOrder = $options['general']['SliderLookOrder'];
$AllowSort = $options['general']['AllowSort'];
$FullSizeGallery = $options['general']['FullSizeGallery'];
$FullScreenGallery = 0;
$Search = $options['pro']['Search'];
$GalleryUpload = $options['pro']['GalleryUpload'];

// Reihenfolge der Gallerien wird ermittelt

$orderGalleries = array($SliderLookOrder =>'SliderLookOrder', $ThumbLookOrder =>'ThumbLookOrder', $HeightLookOrder => 'HeightLookOrder', $RowLookOrder => 'RowLookOrder');

ksort($orderGalleries);

/* categorien werden aus json jetzt geprüft
// Kategorien werden erstellt
$categories = $wpdb->get_results( "SELECT * FROM $tablename_categories WHERE GalleryID = '$galeryID' ORDER BY Field_Order" );

echo "<pre>";
print_r($categories);
echo "</pre>";

$categoriesCheck = 0;

foreach($categories as $category){
    if($category->Active==1 && $CatWidget==1){
        $categoriesCheck = 1;
    }
}
*/
//var_dump($orderGalleries);

/*if(@$selectGalleryLookOrder){
    foreach($selectGalleryLookOrder[0] as $key => $value){

        @$orderGalleries[$value]=$key;

    }
}*/



?>
    <script>
        var index = <?php echo json_encode($galeryID) ?>;
        cgJsData[index].vars.orderGalleries = <?php echo json_encode($orderGalleries) ?>;

    </script>


<?php
//echo 'LooksCount<br>';
//var_dump($LooksCount);
//var_dump($orderGalleries);

if($GalleryUpload==1 OR $AllowSort == 1 OR $LooksCount>1 or !empty($categories) or $Search==1 or $FullSizeGallery==1 OR $options['general']['RandomSortButton']==1){

    if($GalleryUpload==1 OR $AllowSort == 1 OR $LooksCount>1 or $FullSizeGallery==1 OR $options['general']['RandomSortButton']==1 or $Search==1 ){

        echo "<div class='cg_gallery_view_sort_control' id='cgGalleryViewSortControl$galeryID' >";

        $pluginsUrl = plugins_url();

        echo "<div class='cg_sort_div'>";

        if($GalleryUpload==1){

            echo "<div class='cg-gallery-upload' data-cg-gid='$galeryID'>";

            echo "</div>";
        }

        if($AllowSort == 1 OR $options['general']['RandomSortButton']==1){


            if($AllowSort == 1){

                $selected = '';

                if($options['general']['RandomSort']==1){
                    $selected = 'selected';
                }

                            ?>
                <select name="2" id="cg_select_order<? echo $galeryID;?>" class="cg_select_order">

                    <option value="1" class="cg_date_descend" <?php echo $selected; ?> ><?php echo $language_DateDescend; ?></option>
                    <option value="2"  class="cg_date_ascend" <?php echo $selected; ?>  ><?php echo $language_DateAscend; ?></option>
                    <option value="3"  class="cg_comments_descend" <?php echo $selected; ?>  ><?php echo $language_CommentsDescend; ?></option>
                    <option value="4"  class="cg_comments_ascend" <?php echo $selected; ?>  ><?php echo $language_CommentsAscend; ?></option>
                    <?php  if($options['general']['HideUntilVote']!=1 AND $options['general']['ShowOnlyUsersVotes']!=1){ ?>
                        <option value="5"  class="cg_rating_descend" <?php echo $selected; ?> ><?php echo $language_RatingDescend; ?></option>
                        <option value="6"  class="cg_rating_ascend" <?php echo $selected; ?> ><?php echo $language_RatingAscend; ?></option>
                        <?php
                    }
                    // if($options['general']['RandomSortButton']==1){
                    ?>
                    <option value="7" class="cg_random_sort" <?php echo $selected; ?>  ><?php echo 'Random'; ?></option>
                    <?php

                    // }

                    ?>
                </select>
                <?php

            }

            if($options['general']['RandomSortButton']==1){
                echo "<div class='cg-lds-dual-ring'></div>";
                echo "<span class='cg_random_button cg_hide' data-cg-gid='$galeryID'></span>";
            }

        }

        if($Search==1){
            echo "<div id='cgSearchInputDiv$galeryID' class='cg_search_input_div'>";
            echo "<input type='text' id='cgSearchInput$galeryID' class='cg_search_input' data-cg-gid='$galeryID' />";
            echo "</div>";
        }


        if($FullScreenGallery == 1 or $FullSizeGallery==1){

            echo "<div class='cg-fullsize-div'>";

                if($FullScreenGallery==1){
                    echo  "<div class='cg-center-image-fullscreen' data-cg-gid='$galeryID'></div>";
                }

                if($FullSizeGallery==1){
                    echo "<div class='cg-center-image-close-fullwindow cg_hide' id='cgCenterImageClose$galeryID' data-cg-gid='$galeryID'></div>";
                    echo "<div class='cg-center-image-fullwindow' id='cgCenterImageFullwindowHeader$galeryID' data-cg-gid='$galeryID'></div>";
                }

            echo "</div>";

        }

        echo "</div>";
        echo "</div>";

    }



    echo "<div class='cg_thumbs_and_categories_control'>";
    if(count($orderGalleries)>1){

        $showThumbsControl = false;

        foreach($orderGalleries as $key => $value){

            if($value=="SliderLookOrder" AND $options['general']['SliderLook'] == 1 AND ($options['general']['HeightLook'] == 1 or $options['general']['RowLook'] == 1 or $options['general']['ThumbLook'] == 1)){
                $showThumbsControl=true;
                break;
            }
            if($value=="ThumbLookOrder" AND $options['general']['ThumbLook'] == 1 AND ($options['general']['HeightLook'] == 1 or $options['general']['RowLook'] == 1 or $options['general']['SliderLook'] == 1)){
                $showThumbsControl=true;
                break;
            }
            if($value=="HeightLookOrder" AND $options['general']['HeightLook'] == 1 AND ($options['general']['ThumbLook'] == 1 or $options['general']['RowLook'] == 1 or $options['general']['SliderLook'] == 1)){
                $showThumbsControl=true;
                break;
            }
            if($value=="RowLookOrder" AND $options['general']['RowLook'] == 1  AND ($options['general']['ThumbLook'] == 1 or $options['general']['HeightLook'] == 1 or $options['general']['SliderLook'] == 1)){
                $showThumbsControl=true;
                break;
            }

        }

        $i = 0;

        if($showThumbsControl){

            echo "<div class='cg_gallery_thumbs_control'>";

            foreach($orderGalleries as $key => $value){

                if($i==0){$cg_hide_on='';$cg_hide_off='cg_hide';}else{$cg_hide_on='cg_hide';$cg_hide_off='';}


                if($value=="SliderLookOrder" AND $options['general']['SliderLook'] == 1 AND ($options['general']['HeightLook'] == 1 or $options['general']['RowLook'] == 1 or $options['general']['ThumbLook'] == 1)){
                    $i++;

                    //echo "<option value='1' $selected_look_thumb>View $i</option>";
                    //echo "<a href='$siteURL&1=1&2=".$getOrder."&3=".$start."'><img title='Thumb view' src='$selected_look_thumb' style='float:left;margin-left:5px;' /></a> ";
                    echo "<span title='$language_SliderView' class='cg_view_switcher cg_view_slider cg_view_switcher_off $cg_hide_off' >´</span>";
                    echo "<span title='$language_SliderView' class='cg_view_switcher cg_view_slider cg_view_switcher_on $cg_hide_on' ></span>";
                }

                if($value=="ThumbLookOrder" AND $options['general']['ThumbLook'] == 1 AND ($options['general']['HeightLook'] == 1 or $options['general']['RowLook'] == 1 or $options['general']['SliderLook'] == 1)){
                    $i++;

                    //echo "<option value='1' $selected_look_thumb>View $i</option>";
                    //echo "<a href='$siteURL&1=1&2=".$getOrder."&3=".$start."'><img title='Thumb view' src='$selected_look_thumb' style='float:left;margin-left:5px;' /></a> ";
                    echo "<span title='$language_ThumbView' class='cg_view_switcher cg_view_thumb cg_view_switcher_off $cg_hide_off' >´</span>";
                    echo "<span title='$language_ThumbView' class='cg_view_switcher cg_view_thumb cg_view_switcher_on $cg_hide_on' ></span>";
                }
                if($value=="HeightLookOrder" AND $options['general']['HeightLook'] == 1 AND ($options['general']['ThumbLook'] == 1 or $options['general']['RowLook'] == 1 or $options['general']['SliderLook'] == 1)){
                    $i++;

                    //echo "<option value='2' $selected_look_height>View $i</option>";
                    //echo "<a href='$siteURL&1=2&2=".$getOrder."&3=".$start."'><img title='Height view' src='$selected_look_height' style='float:left;margin-left:5px;'></a> ";
                    echo "<span title='$language_HeightView' class='cg_view_switcher cg_view_height cg_view_switcher_off $cg_hide_off' ></span>";
                    echo "<span title='$language_HeightView' class='cg_view_switcher cg_view_height cg_view_switcher_on $cg_hide_on' ></span>";
                }
                if($value=="RowLookOrder" AND $options['general']['RowLook'] == 1  AND ($options['general']['ThumbLook'] == 1 or $options['general']['HeightLook'] == 1 or $options['general']['SliderLook'] == 1)){
                    $i++;

                    //echo "<option value='3' $selected_look_row>View $i</option>";
                    //echo "<a href='$siteURL&1=3&2=".$getOrder."&3=".$start."'><img title='Row view' src='$selected_look_row' style='float:left;margin-left:5px;'></a> ";
                    echo "<span title='$language_RowView' class='cg_view_switcher cg_view_row cg_view_switcher_off $cg_hide_off' ></span>";
                    echo "<span title='$language_RowView' class='cg_view_switcher cg_view_row cg_view_switcher_on $cg_hide_on' ></span>";
                }

            }
            //echo "<span class='cg_view_switcher_stabilize' style='width:40px;height:40px;display:inline-block;margin:0;padding:0;'></span>";
            echo "</div>";

        }


    }

    include('categories-container.php');

    if($GalleryUpload==1){
        include('gallery-upload-form.php');
    }
    echo "</div>";


}
