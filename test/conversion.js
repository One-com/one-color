var expect = require('unexpected');
var namedColorSamples = require('./samples');
var color = require('../');
var spaces = ['rgb', 'hsl', 'hsv', 'cmyk', 'xyz', 'lab'];

describe('conversion', function () {
  it('converts signed D65 Lab channels to sRGB', function () {
    var sample = color(['LAB', 60, -28, -32, 0.5]);
    expect(sample.css(), 'to equal', 'rgb(0,160,200)');
    expect(sample.rgb().alpha(), 'to equal', 0.5);
  });

  it('converts sRGB red to D65 Lab', function () {
    var red = color('#ff0000').lab();
    expect(red.equals(new color.LAB(53.24, 80.09, 67.2), 0.01), 'to be true');
  });

  it('preserves dark colors below the Lab transition', function () {
    var dark = color('#010204');
    expect(dark.lab().rgb().equals(dark, 1e-6), 'to be true');
  });

  Object.keys(namedColorSamples).forEach(function (namedColor) {
    describe('with named color sample ' + namedColor, function () {
      var instance = color(namedColorSamples[namedColor]);
      spaces.forEach(function (space) {
        it('should convert to ' + space, function () {
          expect(instance[space]().hex(), 'to equal', instance.hex());
        });
      });
    });
  });
});
