var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format__1 = new ol.format.GeoJSON();
var features__1 = format__1.readFeatures(json__1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__1.addFeatures(features__1);
var lyr__1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__1, 
                style: style__1,
                popuplayertitle: 'หลุม',
                interactive: true,
                title: '<img src="styles/legend/_1.png" /> หลุม'
            });
var format___2 = new ol.format.GeoJSON();
var features___2 = format___2.readFeatures(json___2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource___2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource___2.addFeatures(features___2);
var lyr___2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource___2, 
                style: style___2,
                popuplayertitle: 'เนิน_เนินจ้าา',
                interactive: true,
                title: '<img src="styles/legend/__2.png" /> เนิน_เนินจ้าา'
            });
var format__Copy_of_Layer_1_3 = new ol.format.GeoJSON();
var features__Copy_of_Layer_1_3 = format__Copy_of_Layer_1_3.readFeatures(json__Copy_of_Layer_1_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__Copy_of_Layer_1_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__Copy_of_Layer_1_3.addFeatures(features__Copy_of_Layer_1_3);
var lyr__Copy_of_Layer_1_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__Copy_of_Layer_1_3, 
                style: style__Copy_of_Layer_1_3,
                popuplayertitle: 'ถังขยะ_Copy_of_Layer_1',
                interactive: true,
                title: '<img src="styles/legend/_Copy_of_Layer_1_3.png" /> ถังขยะ_Copy_of_Layer_1'
            });
var format__Layer_1_4 = new ol.format.GeoJSON();
var features__Layer_1_4 = format__Layer_1_4.readFeatures(json__Layer_1_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__Layer_1_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__Layer_1_4.addFeatures(features__Layer_1_4);
var lyr__Layer_1_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__Layer_1_4, 
                style: style__Layer_1_4,
                popuplayertitle: 'เสาดิว_Layer_1',
                interactive: true,
                title: '<img src="styles/legend/_Layer_1_4.png" /> เสาดิว_Layer_1'
            });
var format_3_1_Layer_2_5 = new ol.format.GeoJSON();
var features_3_1_Layer_2_5 = format_3_1_Layer_2_5.readFeatures(json_3_1_Layer_2_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_3_1_Layer_2_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_3_1_Layer_2_5.addFeatures(features_3_1_Layer_2_5);
var lyr_3_1_Layer_2_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_3_1_Layer_2_5, 
                style: style_3_1_Layer_2_5,
                popuplayertitle: 'เสา3_1_Layer_2',
                interactive: true,
                title: '<img src="styles/legend/3_1_Layer_2_5.png" /> เสา3_1_Layer_2'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr__1.setVisible(true);lyr___2.setVisible(true);lyr__Copy_of_Layer_1_3.setVisible(true);lyr__Layer_1_4.setVisible(true);lyr_3_1_Layer_2_5.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr__1,lyr___2,lyr__Copy_of_Layer_1_3,lyr__Layer_1_4,lyr_3_1_Layer_2_5];
lyr__1.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr___2.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr__Copy_of_Layer_1_3.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr__Layer_1_4.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_3_1_Layer_2_5.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr__1.set('fieldImages', {'fid': '', 'id': '', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr___2.set('fieldImages', {'fid': '', 'id': '', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr__Copy_of_Layer_1_3.set('fieldImages', {'fid': '', 'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr__Layer_1_4.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_3_1_Layer_2_5.set('fieldImages', {'fid': '', 'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr__1.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr___2.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr__Copy_of_Layer_1_3.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr__Layer_1_4.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_3_1_Layer_2_5.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_3_1_Layer_2_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});