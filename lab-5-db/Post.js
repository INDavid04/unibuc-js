const { DataTypes } = require('sequelize');
const sequelize = require('../database');
const User = require('./User')

/* E2 - Create Post Model with Foreign Key
 * Define a Sequelize model for Posts with the following fields:
 * - id: INTEGER, primary key, auto-increment
 * - title: STRING, not null
 * - content: TEXT, not null
 * - published: BOOLEAN, default false
 * - userId: INTEGER, not null, foreign key referencing users table
 * - createdAt: DATE, auto-generated (use timestamps: true)
 * - updatedAt: DATE, auto-generated (use timestamps: true)
 *
 * Use tableName: 'posts' in the model options
 *
 */

const Post = sequelize.define('Post', {
  // * - id: INTEGER, primary key, auto-increment
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  // * - title: STRING, not null
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  // * - content: TEXT, not null
  content: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  // * - published: BOOLEAN, default false
  published: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  // * - userId: INTEGER, not null, foreign key referencing users table
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  // * - createdAt: DATE, auto-generated (use timestamps: true)
  createdAt: {
    type: DataTypes.DATE
  },
  // * - updatedAt: DATE, auto-generated (use timestamps: true)
  updatedAt: {
    type: DataTypes.DATE
  }
}, {
  tableName: 'posts',
  timestamps: true,
});

Post.belongsTo(User, { foreignKey: 'usesrId' })

module.exports = Post;
