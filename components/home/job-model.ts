/**
 * The hero's sample model, and the C# that Gears generates for it. Every line is the real output of
 * Gears' generator (Gears.Core's ModelMapper and Gears.Framework's CSharpGenerator, for PostgreSQL),
 * for each switch on and off, less the file's header, usings, class comment and [GeneratedCode] attribute.
 */
export interface JobProperty {
  name: string
  kind: string
  /** What its switch says. */
  setting: string
  on: string[]
  off: string[]
  /** Whether the switch starts on. */
  initial: boolean
}

export const opening = [
  "namespace FieldDesk.Models;",
  "",
  "public partial class Job : RecordBase, IFieldDesk",
  "{",
]
export const closing = ["}"]

export const jobProperties: JobProperty[] = [
  {
    name: "Title",
    kind: "Text",
    setting: "Required",
    initial: true,
    on: [
      "    [Required]",
      "    [MaxLength(120)]",
      '    public string Title { get; set; } = "";',
      "",
    ],
    off: ["    [MaxLength(120)]", "    public string? Title { get; set; }", ""],
  },
  {
    name: "Reference",
    kind: "Text",
    setting: "Unique",
    initial: false,
    on: [
      "    [Required]",
      "    [MaxLength(20)]",
      "    [DbIndex(Unique = true)]",
      '    public string Reference { get; set; } = "";',
    ],
    off: [
      "    [Required]",
      "    [MaxLength(20)]",
      '    public string Reference { get; set; } = "";',
    ],
  },
  {
    name: "Due",
    kind: "Date",
    setting: "Optional",
    initial: true,
    on: ["    public DateOnly? Due { get; set; }", ""],
    off: ["    public DateOnly Due { get; set; }", ""],
  },
  {
    name: "Estimate",
    kind: "Number",
    setting: "Currency",
    initial: true,
    on: [
      "    [DbFormat(DataTypeFormat.Currency)]",
      "    [DbColumn(Precision = 18, Scale = 2)]",
      "    public decimal Estimate { get; set; }",
    ],
    off: [
      "    [DbColumn(Precision = 18, Scale = 2)]",
      "    public decimal Estimate { get; set; }",
    ],
  },
  {
    name: "Technician",
    kind: "Relation",
    setting: "Has one",
    initial: false,
    on: [
      "    /// <summary>",
      "    /// The key of Technician. Set it to relate a record without loading it.",
      "    /// </summary>",
      "    public Key? TechnicianId { get; set; }",
      "",
      "    [DbHasOne(InverseRelation = DbRelationType.SingleSided)]",
      "    public Technician? Technician { get; set; }",
    ],
    off: [],
  },
]

/** The most lines the code can have, so the panel keeps its height. */
export const mostLines =
  opening.length +
  closing.length +
  jobProperties.reduce((n, p) => n + Math.max(p.on.length, p.off.length), 0)
