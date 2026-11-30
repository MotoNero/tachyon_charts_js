# Medical images

DICOM and NIfTI, window and level, MPR, reformats, measurements and segmentation.

## Medical images

![An axial slice of a synthetic head in the brain window with the directions of the patient and the value under the pointer](../images/medical-image.png)

`@tachyon-charts/medical` shows images of scanners in millimetres, without any data about the patient.
`MedicalImageDisplay` takes the values of an image with the spacing of its pixels and its directions in the patient
(`PatientOrientation`), shows them in a window of grey values (`CtWindowPresets.brain`, `bone`, `lung` or
`setWindow`) and marks the directions of the patient at the edges. Dragging with the left button sets window and
level, keys 1 to 3 choose the presets, the colour bar narrows the window under the wheel and moves it when dragged;
the pointer shows the value and the place in millimetres. `MedicalVolume` holds a volume with its voxel spacing,
`MedicalSlices.cut` takes its axial, coronal or sagittal slice through a place, and `MedicalPhantoms` builds a
synthetic head and chest in Hounsfield units for trying things out.

```ts
import { CtWindowPresets, MedicalImageDisplay, MedicalPhantoms, MedicalSlices } from '@tachyon-charts/medical';

const slice = MedicalSlices.cut(MedicalPhantoms.head(), 'axial', new Point3D(0, 0, 97));
const image = new MedicalImageDisplay(slice.values, slice.width, slice.height, slice.spacing, slice.orientation, 'HU');
image.applyPreset(CtWindowPresets.brain);
image.configure(builder);
```

`DicomReader` reads uncompressed DICOM images (implicit and explicit VR, little and big endian, 8 and 16 bits, signed
or not, with their scale); it keeps only the values and the geometry of the image, and skips every other tag, so no
data about the patient is kept or shown, not even in an error. `DicomSeriesReader` stacks the images of a series along
the normal of the slices into a `MedicalVolume`, and `NiftiImageReader` reads `.nii` and `.nii.gz` volumes with their
scale and their geometry from the sform or qform, turned into the directions of DICOM. `MedicalImageDisplay.fromImage`
shows a DICOM image in the window its file suggests. Files are read in the browser and sent nowhere.

```ts
import { DicomSeriesReader, MedicalSlices, NiftiImageReader } from '@tachyon-charts/medical';

const volume = files.length === 1 ? await NiftiImageReader.readFile(files[0]) : await DicomSeriesReader.readFiles(files);
MedicalSlices.display(volume, 'axial', new Point3D(0, 0, 40)).configure(builder);
```

![A distance across the skull, an angle, a circle and a freehand region with area, mean, deviation and range in HU](../images/medical-measurements.png)

`MedicalImageDisplay.measurements` measures in millimetres, whatever the spacing of the pixels: distances, angles,
circles, rectangles and freehand regions, the regions with their area, circumference and the mean, standard deviation,
lowest and highest value of the pixels whose middles lie inside. Keys D, A, C, R and F or the bar of tools
(`showsTools`) choose a tool, a drag draws, dragging a point changes a measurement, Delete removes it and Ctrl+Z takes
any of it back. `save` and `load` keep the measurements as JSON, `volume(name)` adds up the regions of a name over the
slices. `MedicalProfile` shows the values along a distance and `MedicalHistogram` the values of a region or the whole
slice with the window as a band, each in a chart of its own that follows the measurements.

```ts
const layer = image.measurements;
layer.add('distance', [{ x: 33, y: 140 }, { x: 159, y: 140 }], undefined, 'Width');
const focus = layer.add('circle', [{ x: 62.5, y: 82 }, { x: 68.5, y: 82 }], undefined, 'Focus');
console.log(focus.result.mean, focus.result.standardDeviation);
new MedicalProfile(image).configure(profileBuilder);
```

![The synthetic head in 3D with three planes, and its axial, coronal and sagittal slices with the place as a cross](../images/medical-mpr.png)

`MedicalMprDisplay` shows a volume in three planes through one place: `axial`, `coronal` and `sagittal` are slices to
put in charts of their own (`configure`), with the place as a cross, the number of the slice and the directions of the
patient, and `configure3D` shows the volume in a 3D chart with the three planes at the place. A click moves the place
and all slices follow, the wheel and the arrow keys step through the slices, dragging sets one window for all, and
each slice measures like a single image; `MedicalProfile` and `MedicalHistogram` follow a slice as well.

```ts
const display = new MedicalMprDisplay(volume);
scene3D(builder, (scene) => display.configure3D(scene));
display.axial.configure(axialBuilder);
display.setPosition(new Point3D(90, 100, 60));
```

![A curved section along an arc in front of the synthetic chest: ribs, sternum and lungs straightened](../images/medical-curved.png)

`MedicalObliqueSlice` cuts the volume of a display along a plane in any direction, sampled between the voxels: it can
stand upright on a distance drawn on a slice (`followLine`), move along its normal with the wheel, face the view of a 3D
chart with the key V and show its outline in that chart (`configure3D`). `MedicalCurvedSlice` follows a line, an angle
or a freehand path drawn on a slice down through the whole volume and shows it straightened, such as a section along
the front of the chest.

```ts
const oblique = new MedicalObliqueSlice(display);
oblique.followLine(display.axial);
const curved = new MedicalCurvedSlice(display.axial);
curved.path = display.axial.measurements.add('freehand', arc);
curved.configure(curvedBuilder);
```

![Two labels of the synthetic head in colour over the three slices and as lit surfaces in 3D](../images/medical-segmentation.png)

`MedicalSegmentation` holds labels on a raster of its own with its geometry in the patient, and `MedicalSegment`
the name, colour, opacity and visibility of each label. `addSegmentation` puts the labels onto the voxels of the volume
of an MPR display: they show in colour over all slices, and in 3D either as one volume of labels or as a lit surface per
label (`threeDMode`). `NiftiSegmentationReader` reads label maps of NIfTI files.

```ts
const labels = await NiftiSegmentationReader.readFile(file, [new MedicalSegment(1, 'Tumour', red)], 'surface');
display.addSegmentation(labels);
```

The measurements of the three slices show as lines in the 3D chart of the volume, a click on the volume moves the place
of all slices, and `display.cine` plays the slices of a plane as a film (Space in a slice, + and − change the speed).
`DicomSegReader` reads binary DICOM segmentation objects with the names and colours of their segments.

## Real sample datasets

Besides the synthetic phantoms, `MedicalSampleDataset` offers two real volumes of public archives: a chest CT of The
Cancer Imaging Archive (`thoraxCt`, LIDC-IDRI-0001, a DICOM series of about 35 MB, CC BY 3.0) and a head MRI of
OpenNeuro (`headMri`, ds000001 subject 01, a NIfTI file of about 6 MB, CC0). Nothing is downloaded until `load` is
called: it fetches the data, checks them against a SHA-256 checksum and keeps them in the storage of the browser, so
that a second visit reads them from there. Show `license`, `citation` and, where given, `termsUri` to the user, as the
licenses ask for attribution. The medical pages of the showroom offer both beside the phantoms.

```ts
const dataset = MedicalSampleDataset.thoraxCt;
const volume = await dataset.load({ onProgress: ({ bytes, share }) => console.log(bytes, share) });
const display = new MedicalMprDisplay(volume);
display.applyPreset(CtWindowPresets.lung);
caption.textContent = `${dataset.citation} | License: ${dataset.license}`;
```

